// guanzhao-mode-ask-ultra 浏览器端：在 composer 下方挂「观照」「深照」两个按钮。
// 观照 = 自动执行 /guanzhao（三问）；深照 = 自动执行 /shenzhao（悟V9.0 短版）。
// 仅 web 界面可见；iOS 原生界面不运行此文件，请用 /guanzhao、/shenzhao 命令。
window.__ModuleLoader__.load({
  id: 'dsh-guanzhao-mode-ask-ultra',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const BASE_STYLE = {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '4px',
      padding: '2px 10px',
      fontSize: '12px',
      lineHeight: '20px',
      border: '1px solid rgba(128,128,128,0.35)',
      borderRadius: '999px',
      cursor: 'pointer',
      transition: 'color 120ms ease, background 120ms ease, border-color 120ms ease',
      background: 'transparent',
      marginRight: '6px',
    }

    function makeButton(accent) {
      return function (props) {
        const { inputActions } = props
        const [hover, setHover] = React.useState(false)
        const onClick = () => {
          inputActions.setDraft(accent.command)
          inputActions.submit()
        }
        const color = hover ? '#c4c4c4' : '#8a8a8a'
        return h('button', {
          type: 'button',
          onClick,
          onMouseEnter: () => setHover(true),
          onMouseLeave: () => setHover(false),
          title: accent.title,
          'aria-label': accent.title,
          style: Object.assign({}, BASE_STYLE, {
            color,
            background: hover ? 'rgba(128,128,128,0.10)' : 'transparent',
            borderColor: accent.border,
          }),
        },
          h('svg', {
            width: '13', height: '13', viewBox: '0 0 24 24', fill: 'none',
            stroke: 'currentColor', strokeWidth: '1.8',
            strokeLinecap: 'round', strokeLinejoin: 'round',
            style: { display: 'block', flex: 'none' },
          },
            h('path', { d: accent.path }),
            h('circle', { cx: '12', cy: '12', r: '3' }),
          ),
          accent.label,
        )
      }
    }

    const GuanZhaoButton = makeButton({
      command: '/guanzhao',
      label: '观照',
      border: 'rgba(128,128,128,0.35)',
      path: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z',
      title: '观照上一条 AI 回复：三问照出隐含立场、未言明前提与受益方（只追问，不裁决）',
    })

    const ShenZhaoButton = makeButton({
      command: '/shenzhao',
      label: '深照',
      border: 'rgba(129,140,248,0.45)',
      path: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z',
      title: '深照上一条 AI 回复：用悟V9.0 框架做短版分析（≤300字，回复「完整」看全部八层）',
    })

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('conversation.composer.dock', () =>
          ctx.slots.register(
            { name: 'conversation.composer.dock', id: 'guanzhao-mode-ask-ultra-button', order: 5 },
            GuanZhaoButton,
          ),
        )
        ctx.slots.inject('conversation.composer.dock', () =>
          ctx.slots.register(
            { name: 'conversation.composer.dock', id: 'guanzhao-mode-ask-ultra-shenzhao-button', order: 6 },
            ShenZhaoButton,
          ),
        )
      },
    }
  },
})
