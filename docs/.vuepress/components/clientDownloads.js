export const clientPlatforms = [
  { id: 'windows', label: 'Windows' },
  { id: 'macos', label: 'macOS' },
  { id: 'ios', label: 'iOS' },
  { id: 'android', label: 'Android' },
  { id: 'linux', label: 'Linux' },
]

const clashMiDownload = 'https://clashmi.app/download'
const shadowrocketDownload = 'https://apps.apple.com/us/app/shadowrocket/id932747118'

export const clientDownloads = [
  {
    name: 'Clash Mi',
    description: '基于 Mihomo 的图形客户端，用于导入兼容的订阅和管理节点。',
    download: clashMiDownload,
    downloadLabel: '官方下载安装',
    tutorial: '/posts/clash-mi',
    tutorialLabel: 'Clash Mi 教程',
    availability: {
      windows: { download: `${clashMiDownload}#windows`, note: '从 Windows 栏选择稳定版安装包或压缩包。' },
      macos: { download: `${clashMiDownload}#macos`, note: '从 macOS 栏进入官方安装说明。' },
      ios: {
        download: 'https://apps.apple.com/us/app/clash-mi/id6744321968',
        downloadLabel: 'App Store',
        note: '在 iPhone 或 iPad 上打开 App Store 安装。',
      },
      android: { download: `${clashMiDownload}#android`, note: '从 Android 栏选择与设备架构匹配的 APK。' },
      linux: { download: `${clashMiDownload}#linux`, note: '从 Linux 栏选择适合发行版的 deb 或 rpm 安装包。' },
    },
  },
  {
    name: 'v2rayN',
    description: '支持 Xray、sing-box 等内核的桌面图形客户端。',
    download: 'https://github.com/2dust/v2rayN/releases',
    downloadLabel: 'GitHub 发布页',
    tutorial: '/posts/v2rayn',
    tutorialLabel: 'Windows 设置教程',
    availability: {
      windows: { note: '在发布页的 Assets 中选择 Windows 版，并核对系统架构。' },
      macos: { note: '选择 macOS 安装包，按 Apple 芯片或 Intel 芯片匹配。' },
      linux: { note: '在发布页查找 Linux 构建，按发行版和 CPU 架构选择文件。' },
    },
  },
  {
    name: 'Shadowrocket',
    description: 'Apple 平台的规则代理客户端。价格及可用性以当前 App Store 地区为准。',
    download: shadowrocketDownload,
    downloadLabel: 'App Store',
    tutorial: '/posts/shadowrocket',
    tutorialLabel: 'iPhone / iPad 设置教程',
    availability: {
      macos: { download: `${shadowrocketDownload}?platform=mac`, note: '通过 Mac App Store 查看系统兼容性并安装。' },
      ios: { note: '通过 iPhone 或 iPad 的 App Store 查看系统兼容性并安装。' },
    },
  },
].map((client) => ({
  ...client,
  platforms: clientPlatforms.filter(({ id }) => client.availability[id]).map(({ label }) => label).join('、'),
}))
