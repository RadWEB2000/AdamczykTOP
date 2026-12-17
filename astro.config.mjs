// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import alpinejs from '@astrojs/alpinejs';
import sitemap from '@astrojs/sitemap';
// https://astro.build/config
export default defineConfig({
    site:'https://adamczyk.top',
    trailingSlash:'never',
    integrations: [alpinejs({ entrypoint: '/src/lib/configs/alpine' }), sitemap()],
    i18n:{
        locales:['pl','es','en'],
        defaultLocale:'pl',
        routing: {
            prefixDefaultLocale: false,
            redirectToDefaultLocale:false
        }
    },
    prefetch:{
        prefetchAll:true,
        defaultStrategy:'tap',
    },
    devToolbar:{
        enabled:true,
        placement:'bottom-left'
    },
    fonts: [
        {
            provider:fontProviders.local(),
            name:'Bricolage Grotesque',
            formats:["woff2"],
            cssVariable:'--font-bricolage-grotesque',
            subsets:['latin','latin-ext'],
            options:{
                variants:[
                    {
                        src:['./src/assets/fonts/bricolage-grotesque.woff2'],
                        weight:'100 900',
                        style:'normal'
                    }
                ]
            }
        },
        {
            provider:fontProviders.local(),
            name:'Plus Jakarta Sans',
            formats:["woff2"],
            cssVariable:'--font-plus-jakarta-sans',
            subsets:['latin','latin-ext'],
            options:{
                variants:[
                    {
                        src:['./src/assets/fonts/plus-jakarta-sans.woff2'],
                        weight:'100 900',
                        style:'normal'
                    },
                    {
                        src:['./src/assets/fonts/plus-jakarta-sans-italic.woff2'],
                        weight:'100 900',
                        style:'italic'
                    }
                ]
            }
        },
        {
            provider:fontProviders.local(),
            name:'Inter',
            formats:["woff2"],
            cssVariable:'--font-inter',
            subsets:['latin','latin-ext'],
            options:{
                variants:[
                    {
                        src:['./src/assets/fonts/inter.woff2'],
                        weight:'100 900',
                        style:'normal'
                    },
                    {
                        src:['./src/assets/fonts/inter-italic.woff2'],
                        weight:'100 900',
                        style:'italic'
                    }
                ]
            }
        }
    ]
});
