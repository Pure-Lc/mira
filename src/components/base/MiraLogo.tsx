/** Mira 品牌标志：紫蓝渐变圆角方块 + 白色四角星，纯 SVG，不依赖图片文件。 */
export const MiraLogo = ({ size = 32 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <defs>
      <linearGradient id="mira-logo-gradient" x1="0" y1="0" x2="32" y2="32">
        <stop offset="0%" stopColor="#7C5CFF" />
        <stop offset="100%" stopColor="#4F8CFF" />
      </linearGradient>
    </defs>
    <rect width="32" height="32" rx="9" fill="url(#mira-logo-gradient)" />
    <path d="M16 7l2.1 6.9L25 16l-6.9 2.1L16 25l-2.1-6.9L7 16l6.9-2.1L16 7Z" fill="#fff" />
  </svg>
)
