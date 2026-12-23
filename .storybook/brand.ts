import { create } from 'storybook/theming'

const mark =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 146 34"><g transform="translate(1 3) scale(.29)" fill="#165743"><path d="M0 88V8h17l23 35L63 8h17v80H60V43L40 73 20 43v45Z"/><path fill="#739e38" fill-rule="evenodd" d="M90 8h27a40 40 0 0 1 0 80H90Zm20 19v42h7a21 21 0 0 0 0-42Z"/></g><text x="55" y="25" font-family="Arial,sans-serif" font-weight="700" font-size="25" letter-spacing="-1" fill="#192b27">md/ui</text></svg>'

export const brand = create({
  base: 'light',
  brandTitle: 'MD UI',
  brandImage: 'data:image/svg+xml,' + encodeURIComponent(mark),
  brandUrl: '?path=/story/início--visao-geral',
  brandTarget: '_self',
  fontBase: 'Inter, system-ui, sans-serif',
  fontCode: 'ui-monospace, monospace',
  colorPrimary: '#165743',
  colorSecondary: '#165743',
  appBg: '#f6f7f2',
  appContentBg: '#fff',
  appBorderColor: '#d9e1d8',
  appBorderRadius: 10,
  barBg: '#fff',
  barTextColor: '#4e625b',
  barSelectedColor: '#165743',
  textColor: '#192b27',
  textMutedColor: '#4e625b',
  inputBorder: '#64766d',
  inputBorderRadius: 8,
})
