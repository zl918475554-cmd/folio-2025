import { Events } from './Events.js'

export class I18n
{
    static LANGUAGES = {
        en: { name: 'English', flag: 'gb' },
        zh: { name: '中文', flag: 'cn' },
        fr: { name: 'Français', flag: 'fr' },
        ja: { name: '日本語', flag: 'jp' },
        ru: { name: 'Русский', flag: 'ru' }
    }

    static instance = null

    static getInstance()
    {
        if(!I18n.instance)
        {
            I18n.instance = new I18n()
        }
        return I18n.instance
    }

    constructor()
    {
        if(I18n.instance)
            return I18n.instance

        I18n.instance = this

        this.events = new Events()
        
        this.translations = {}
        this.currentLanguage = null
        this.fallbackLanguage = 'en'

        this.isInitialized = false
    }

    init()
    {
        if(this.isInitialized)
            return

        this.loadTranslations()
        this.detectLanguage()
        this.applyLanguage()
        
        this.isInitialized = true
    }

    loadTranslations()
    {
        const translations = import.meta.glob('../data/locales/*.js', { import: 'default', eager: true })
        
        for(const path in translations)
        {
            const langCode = path.match(/locales\/(\w+)\.js$/)[1]
            this.translations[langCode] = translations[path]
        }
    }

    detectLanguage()
    {
        const savedLanguage = localStorage.getItem('language')
        if(savedLanguage && I18n.LANGUAGES[savedLanguage])
        {
            this.currentLanguage = savedLanguage
            return
        }

        const browserLanguages = navigator.languages || [ navigator.language ]
        for(const lang of browserLanguages)
        {
            const langCode = lang.split('-')[0]
            if(I18n.LANGUAGES[langCode])
            {
                this.currentLanguage = langCode
                return
            }
        }

        this.currentLanguage = this.fallbackLanguage
    }

    setLanguage(langCode)
    {
        if(!I18n.LANGUAGES[langCode])
            return false

        if(langCode === this.currentLanguage)
            return true

        this.currentLanguage = langCode
        localStorage.setItem('language', langCode)
        
        this.applyLanguage()
        
        this.events.trigger('languageChanged', [ langCode ])

        return true
    }

    applyLanguage()
    {
        this.updateDocumentLang()
        this.updateDOMTranslations()
    }

    updateDocumentLang()
    {
        document.documentElement.lang = this.currentLanguage
    }

    updateDOMTranslations()
    {
        const elements = document.querySelectorAll('[data-i18n]')
        elements.forEach(element =>
        {
            const key = element.dataset.i18n
            const translation = this.t(key)
            
            if(translation !== key)
            {
                if(element.dataset.i18nAttr)
                {
                    element.setAttribute(element.dataset.i18nAttr, translation)
                }
                else
                {
                    element.textContent = translation
                }
            }
        })

        const htmlElements = document.querySelectorAll('[data-i18n-html]')
        htmlElements.forEach(element =>
        {
            const key = element.dataset.i18nHtml
            const translation = this.t(key)
            
            if(translation !== key)
            {
                element.innerHTML = translation
            }
        })
    }

    t(key, params = {})
    {
        let translation = this.getNestedTranslation(this.translations[this.currentLanguage], key)
        
        if(translation === undefined)
        {
            translation = this.getNestedTranslation(this.translations[this.fallbackLanguage], key)
        }

        if(translation === undefined)
        {
            console.warn(`Translation key not found: ${key}`)
            return key
        }

        for(const paramKey in params)
        {
            translation = translation.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), params[paramKey])
        }

        return translation
    }

    getNestedTranslation(obj, key)
    {
        if(!obj) return undefined

        const keys = key.split('.')
        let current = obj

        for(const k of keys)
        {
            if(current[k] === undefined)
                return undefined
            current = current[k]
        }

        return current
    }

    getAvailableLanguages()
    {
        return Object.keys(I18n.LANGUAGES)
    }

    getLanguageInfo(langCode)
    {
        return I18n.LANGUAGES[langCode] || null
    }

    getCurrentLanguage()
    {
        return this.currentLanguage
    }
}
