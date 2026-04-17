import { Game } from './Game.js'

export class Options
{
    constructor()
    {
        this.game = Game.getInstance()
        this.element = this.game.menu.items.get('options').contentElement

        this.setSound()
        this.setQuality()
        this.setRespawn()
        this.setReset()
        this.setRenderer()
        this.setServer()
        this.setLanguage()
    }

    setSound()
    {
        const element = this.element.querySelector('.js-audio-toggle')

        element.addEventListener('click', this.game.audio.mute.toggle)
    }

    setQuality()
    {
        const element = this.element.querySelector('.js-quality-toggle')
        const text = element.querySelector('span')
        text.textContent = this.game.quality.level === 0 ? this.game.i18n.t('options.qualityHigh') : this.game.i18n.t('options.qualityLow')

        element.addEventListener('click', () =>
        {
            this.game.quality.changeLevel(this.game.quality.level === 0 ? 1 : 0)
        })

        this.game.quality.events.on('change', () =>
        {
            text.textContent = this.game.quality.level === 0 ? this.game.i18n.t('options.qualityHigh') : this.game.i18n.t('options.qualityLow')
        })
    }

    setRespawn()
    {
        const element = this.element.querySelector('.js-respawn')

        element.addEventListener('click', () =>
        {
            this.game.player.respawn()
            this.game.menu.close()
        })
    }

    setReset()
    {
        const element = this.element.querySelector('.js-reset')

        element.addEventListener('click', () =>
        {
            this.game.reset()
            this.game.menu.close()
        })
    }

    setRenderer()
    {        
        if(this.game.rendering.renderer.backend.isWebGLBackend)
        {
            const element = this.element.querySelector('.js-renderer')
            element.classList.remove('is-success')
            element.classList.add('is-danger')

            const text = element.querySelector('span')
            text.textContent = 'WebGL'

            const tooltip = element.querySelector('.js-tooltip')
            tooltip.innerHTML = this.game.i18n.t('options.rendererTooltipError')
        }
    }

    setServer()
    {
        const element = this.element.querySelector('.js-server')
        const text = element.querySelector('span')
        const tooltip = element.querySelector('.js-tooltip')
        
        const update = (connected) =>
        {
            if(connected)
            {
                element.classList.add('is-success')
                element.classList.remove('is-danger')
                
                text.textContent = this.game.i18n.t('common.online')

                tooltip.innerHTML = this.game.i18n.t('options.serverTooltipOnline')
            }
            else
            {
                element.classList.remove('is-success')
                element.classList.add('is-danger')
                text.textContent = this.game.i18n.t('common.offline')

                tooltip.innerHTML = this.game.i18n.t('options.serverTooltipOffline')
            }
        }

        update(this.game.server.connected)

        this.game.server.events.on('connected', () =>
        {
            update(true)
        })
        this.game.server.events.on('disconnected', () =>
        {
            update(false)
        })
    }

    setLanguage()
    {
        const element = this.element.querySelector('.js-language-toggle')
        const text = element.querySelector('.js-language-current')
        
        const languages = this.game.i18n.getSupportedLanguages()
        let currentIndex = languages.indexOf(this.game.i18n.currentLanguage)
        
        const updateLanguageDisplay = () =>
        {
            text.textContent = this.game.i18n.getLanguageName(this.game.i18n.currentLanguage)
            currentIndex = languages.indexOf(this.game.i18n.currentLanguage)
        }
        
        updateLanguageDisplay()
        
        element.addEventListener('click', () =>
        {
            currentIndex = (currentIndex + 1) % languages.length
            const newLanguage = languages[currentIndex]
            this.game.i18n.setLanguage(newLanguage)
        })
        
        this.game.i18n.events.on('languageChange', () =>
        {
            updateLanguageDisplay()
            this.game.i18n.updateHTMLElements()
        })
    }
}