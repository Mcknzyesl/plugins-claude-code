import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Cores medidas na tela do Antigravity: fundo #070708, lateral #111114, caixa #15151a, texto branco.
const { theme, problems } = makeColors({
  label: 'Antigravity',
  only: 'dark',
  roles: { accent: { seed: '#d6d6da', fillShade: 250 }, danger: '#f0787d', success: '#86d9a5', warning: '#e6c07b', pro: '#b9b4e6' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#070708',
        'surface-1': '#0d0d11',
        'surface-2': '#111114',
        'surface-3': '#15151a',
        'text-primary': '#ffffff',
        'text-secondary': '#c8c9d1',
        'text-muted': '#a0a0a3',
      },
    },
  },
})

export const pendencias = problems

const CORES: ThemeSetArgs = { colors: theme, overrideColorScheme: 'dark' }

const VISUAL: ThemeSetArgs = {
  ...CORES,
  backdrop: { scene: 'poeira', glass: { blur: 14, tint: '#0d0d11', opacity: 0.86 } },
}

// Poeira de estrelas sobre o preto. Desenho proprio, sem marca de ninguem.
const CENA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice"><style> circle { fill: #e6edf7 } .p0 { animation: sobe 26s ease-in-out infinite alternate } .p1 { animation: desce 34s ease-in-out infinite alternate } .p2 { animation: lado 30s ease-in-out infinite alternate } .p3 { animation: sobe 40s ease-in-out infinite alternate } @keyframes sobe { from { transform: translate(0px, 8px) } to { transform: translate(10px, -26px) } } @keyframes desce { from { transform: translate(0px, -10px) } to { transform: translate(-14px, 18px) } } @keyframes lado { from { transform: translate(-16px, 0px) } to { transform: translate(18px, -10px) } } </style><defs><radialGradient id="luz" cx="0.5" cy="1" r="0.75"><stop offset="0" stop-color="#cfdced" stop-opacity="0.10"/><stop offset="0.5" stop-color="#8f9db3" stop-opacity="0.03"/><stop offset="1" stop-color="#070708" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="1000" fill="#070708"/><rect x="0" y="560" width="1600" height="440" fill="url(#luz)"/><circle class="p0" cx="539" cy="731" r="1.1" opacity="0.39"/><circle class="p1" cx="853" cy="791" r="1.1" opacity="0.8"/><circle class="p2" cx="378" cy="714" r="2.1" opacity="0.38"/><circle class="p3" cx="194" cy="807" r="1.1" opacity="0.82"/><circle class="p0" cx="993" cy="850" r="1.1" opacity="0.64"/><circle class="p1" cx="647" cy="958" r="1.1" opacity="0.63"/><circle class="p2" cx="257" cy="805" r="1.1" opacity="0.64"/><circle class="p3" cx="889" cy="878" r="1.1" opacity="0.64"/><circle class="p0" cx="1006" cy="792" r="1.1" opacity="0.63"/><circle class="p1" cx="976" cy="827" r="2.1" opacity="0.74"/><circle class="p2" cx="749" cy="944" r="1.7" opacity="0.5"/><circle class="p3" cx="1236" cy="882" r="1.4" opacity="0.39"/><circle class="p0" cx="504" cy="826" r="1.7" opacity="0.71"/><circle class="p1" cx="486" cy="960" r="1.1" opacity="0.61"/><circle class="p2" cx="304" cy="784" r="2.1" opacity="0.56"/><circle class="p3" cx="1484" cy="711" r="1.7" opacity="0.52"/><circle class="p0" cx="578" cy="827" r="2.1" opacity="0.38"/><circle class="p1" cx="199" cy="764" r="1.1" opacity="0.38"/><circle class="p2" cx="1098" cy="868" r="2.1" opacity="0.49"/><circle class="p3" cx="631" cy="874" r="1.1" opacity="0.82"/><circle class="p0" cx="586" cy="858" r="2.1" opacity="0.38"/><circle class="p1" cx="1197" cy="726" r="1.4" opacity="0.55"/><circle class="p2" cx="1417" cy="827" r="1.4" opacity="0.57"/><circle class="p3" cx="873" cy="933" r="2.1" opacity="0.78"/><circle class="p0" cx="472" cy="804" r="1.7" opacity="0.69"/><circle class="p1" cx="623" cy="753" r="1.1" opacity="0.44"/><circle class="p2" cx="403" cy="754" r="2.1" opacity="0.77"/><circle class="p3" cx="330" cy="768" r="1.4" opacity="0.56"/><circle class="p0" cx="606" cy="846" r="1.4" opacity="0.7"/><circle class="p1" cx="823" cy="860" r="1.1" opacity="0.58"/><circle class="p2" cx="1349" cy="952" r="2.1" opacity="0.55"/><circle class="p3" cx="643" cy="822" r="2.1" opacity="0.38"/><circle class="p0" cx="160" cy="747" r="1.4" opacity="0.4"/><circle class="p1" cx="949" cy="718" r="1.4" opacity="0.62"/><circle class="p2" cx="1464" cy="428" r="0.8" opacity="0.28"/><circle class="p3" cx="969" cy="149" r="1.0" opacity="0.29"/><circle class="p0" cx="951" cy="344" r="0.8" opacity="0.27"/><circle class="p1" cx="1530" cy="340" r="1.0" opacity="0.18"/><circle class="p2" cx="273" cy="510" r="1.2" opacity="0.17"/><circle class="p3" cx="1287" cy="157" r="0.8" opacity="0.16"/><circle class="p0" cx="1469" cy="277" r="1.2" opacity="0.22"/><circle class="p1" cx="100" cy="377" r="1.2" opacity="0.28"/><circle class="p2" cx="1090" cy="217" r="1.0" opacity="0.28"/><circle class="p3" cx="586" cy="194" r="1.2" opacity="0.26"/><circle class="p0" cx="548" cy="194" r="0.8" opacity="0.27"/><circle class="p1" cx="1271" cy="504" r="0.8" opacity="0.16"/></svg>`

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    try {
      await $.theme.set(VISUAL)
    } catch (erro) {
      // uma versao mais antiga pode nao aceitar o fundo animado: fica so com as cores
      $.ui.log(String(erro))
      await $.theme.set(CORES)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={CENA} alt="Poeira de estrelas sobre o preto" isInteractive />
  })
}
