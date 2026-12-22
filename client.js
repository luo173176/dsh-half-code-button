window.__ModuleLoader__.load({
  id: '@local/dsh-half-code-button',
  factory(require) {
    const h = require('react').createElement
    const NS = 'half-code-button', SLOT = 'conversation.input.right', PROMPT = '代码删掉一半，但原来能干的事，一件都别弄坏。'
    const DICTS = {
      zh: { label: '删一半', hint: `发送提示词并替换当前草稿：${PROMPT}` },
      en: { label: 'Halve code', hint: `Send this prompt and replace the current draft: ${PROMPT}` },
    }
    const STYLE = { height:28, padding:'0 10px', border:'1px solid var(--dsw-alias-border-l2)', borderRadius:999, background:'transparent', color:'var(--dsw-alias-label-secondary)', font:'inherit', fontSize:12, fontWeight:500, whiteSpace:'nowrap', cursor:'pointer' }
    function HalfCodeButton({ useInput, inputActions, t }) {
      const busy = !/^(plain|claimed)$/.test(useInput(s => s.phase))
      const label = t('label')
      const click = () => {
        if (busy) return
        inputActions.pruneAttachments([])
        inputActions.setDraft(PROMPT)
        inputActions.submit()
      }
      return h('button', {
        type: 'button', title: t('hint'), 'aria-label': `${label}：${t('hint')}`, disabled: busy,
        style: { ...STYLE, opacity: busy ? .4 : undefined }, onMouseDown: e => e.preventDefault(), onClick: click,
      }, label)
    }
    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, DICTS))
        ctx.slots.inject(SLOT, () => ctx.slots.register({ name: SLOT, id: 'half-code-button', order:50, locale: NS }, HalfCodeButton))
      },
    }
  },
})
