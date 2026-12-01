const countryEndpoint = 'https://api.country.is/'
const publicIpEndpoint = 'https://api64.ipify.org?format=json'
const dnsEndpoint = 'https://dns.google/resolve'
const deadlineMs = 8000

export function normalizeIp(value) {
  if (typeof value !== 'string') return null
  const ip = value.trim()
  if (/^(?:(?:0|[1-9]\d{0,2})\.){3}(?:0|[1-9]\d{0,2})$/u.test(ip)
    && ip.split('.').every((octet) => Number(octet) <= 255)) return ip
  if (!ip.includes(':') || !/^[0-9a-f:.]+$/iu.test(ip)) return null

  try {
    return new URL('https://[' + ip + ']/').hostname.slice(1, -1)
  } catch {
    return null
  }
}

export function normalizeHostname(value) {
  if (typeof value !== 'string') return null
  const name = value.trim()
  if (!/^[\p{L}\p{M}\p{N}.\u3002\uff0e\uff61-]+$/u.test(name)) return null
  try {
    const hostname = new URL('https://' + name + '/').hostname.replace(/\.$/u, '')
    const labels = hostname.split('.')
    if (normalizeIp(hostname) || hostname.length > 253 || labels.length < 2) return null
    if (/(?:^|\.)(?:local|localhost|internal|onion|home\.arpa)$/u.test(hostname)) return null
    return labels.every((label) => /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/u.test(label)) ? hostname : null
  } catch {
    return null
  }
}

export function describeCountry(country) {
  if (!country) return null
  try {
    const name = new Intl.DisplayNames(['zh-CN'], { type: 'region' }).of(country)
    return name === country ? country : name + ' · ' + country
  } catch {
    return country
  }
}

async function requestJson(url, signal) {
  const controller = new AbortController()
  const forwardAbort = () => controller.abort()
  if (signal?.aborted) forwardAbort()
  signal?.addEventListener('abort', forwardAbort, { once: true })
  const deadline = setTimeout(forwardAbort, deadlineMs)

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      cache: 'no-store',
      credentials: 'omit',
      redirect: 'error',
      referrerPolicy: 'no-referrer',
    })
    if (!response.ok) {
      const error = new Error('HTTP ' + response.status)
      error.status = response.status
      throw error
    }
    return await response.json()
  } finally {
    clearTimeout(deadline)
    signal?.removeEventListener('abort', forwardAbort)
  }
}

function ipVersion(ip) {
  return ip.includes(':') ? 'IPv6' : 'IPv4'
}

function nonemptyText(value) {
  return typeof value === 'string' && value.trim() ? value.trim() : null
}

export async function lookupIpAttributes({ ip, signal } = {}) {
  const input = typeof ip === 'string' ? ip.trim() : ''
  const target = input ? normalizeIp(input) : null
  if (input && !target) throw new TypeError('Invalid IP address')
  const url = new URL(target ? encodeURIComponent(target) : '', countryEndpoint)
  url.searchParams.set('fields', 'city,subdivision,asn')
  let locationStatus = 'unavailable'

  try {
    const data = await requestJson(url, signal)
    const address = normalizeIp(data?.ip)
    if (!address || (target && address !== target)) throw new Error('Unexpected IP address')

    return {
      ip: address,
      version: ipVersion(address),
      country: typeof data.country === 'string' && /^[A-Z]{2}$/u.test(data.country) ? data.country : null,
      region: nonemptyText(data.subdivision),
      city: nonemptyText(data.city),
      asn: Number.isInteger(data.asn?.number) && data.asn.number > 0 ? 'AS' + data.asn.number : null,
      company: nonemptyText(data.asn?.organization),
      addressSource: 'Country.is',
      locationStatus: 'available',
    }
  } catch (error) {
    if (signal?.aborted) throw error
    if (error.status === 404) locationStatus = 'not-found'
    if (error.status === 429) locationStatus = 'rate-limited'
  }

  const address = target ?? normalizeIp((await requestJson(publicIpEndpoint, signal))?.ip)
  if (!address) throw new Error('Invalid public IP response')

  return {
    ip: address, version: ipVersion(address), country: null, region: null, city: null,
    asn: null, company: null, addressSource: target ? null : 'ipify', locationStatus,
  }
}

function reverseAddress(ip) {
  if (!ip.includes(':')) return ip.split('.').reverse().join('.')

  const [left, right] = ip.split('::')
  const leading = left ? left.split(':') : []
  const trailing = right ? right.split(':') : []
  const omitted = right === undefined ? [] : Array(8 - leading.length - trailing.length).fill('0')
  const expanded = [...leading, ...omitted, ...trailing].map((segment) => segment.padStart(4, '0')).join('')
  return [...expanded].reverse().join('.')
}

async function queryDns(name, type, signal) {
  const url = new URL(dnsEndpoint)
  url.searchParams.set('name', name)
  url.searchParams.set('type', type)
  url.searchParams.set('edns_client_subnet', '0.0.0.0/0')

  try {
    const data = await requestJson(url, signal)
    const question = data?.Question?.[0]
    if (question?.name !== name + '.' || question.type !== type || data.TC) return null
    return data
  } catch (error) {
    if (signal?.aborted) throw error
    return null
  }
}

export async function resolveHostnameAddresses(value, { signal } = {}) {
  const name = normalizeHostname(value)
  if (!name) throw new TypeError('Invalid public hostname')
  const types = [1, 28]
  const results = await Promise.all(types.map((type) => queryDns(name, type, signal)))
  const addresses = results.flatMap((response, index) => {
    if (response?.Status !== 0 || !Array.isArray(response.Answer)) return []
    const type = types[index]
    return response.Answer.flatMap((answer) => {
      const address = answer?.type === type ? normalizeIp(answer.data) : null
      return address && address.includes(':') === (type === 28) ? [address] : []
    })
  })
  return {
    name,
    addresses: [...new Set(addresses)],
    status: results.every((response) => response?.Status === 0 || response?.Status === 3) ? 'available' : 'partial',
  }
}

export async function lookupIpSignals(value, { signal } = {}) {
  const ip = normalizeIp(value)
  if (!ip) throw new TypeError('Invalid IP address')
  const reversed = reverseAddress(ip)
  const ipv4 = ipVersion(ip) === 'IPv4'
  const [ptr, tor] = await Promise.all([
    queryDns(reversed + (ipv4 ? '.in-addr.arpa' : '.ip6.arpa'), 12, signal),
    ipv4 ? queryDns(reversed + '.dnsel.torproject.org', 1, signal) : null,
  ])
  const ptrRecords = Array.isArray(ptr?.Answer) ? ptr.Answer : []
  const hostnames = ptr?.Status === 0
    ? [...new Set(ptrRecords.filter((answer) => answer?.type === 12)
      .map((answer) => nonemptyText(answer.data)?.replace(/\.$/u, '')).filter(Boolean))]
    : []
  const torRecords = Array.isArray(tor?.Answer) ? tor.Answer : []
  const torMatch = tor?.Status === 0 && torRecords.some((answer) => answer?.type === 1 && answer.data === '127.0.0.2')

  return {
    hostnames,
    ptrStatus: ptr?.Status === 0 || ptr?.Status === 3 ? 'available' : 'unavailable',
    torStatus: !ipv4 ? 'unsupported' : torMatch ? 'listed' : tor?.Status === 3 ? 'not-listed' : 'unavailable',
  }
}
