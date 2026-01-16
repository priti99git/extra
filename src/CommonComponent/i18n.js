import i18n from "i18next";
import { initReactI18next  } from "react-i18next";
import Languagedetector from "i18next-browser-languagedetector";
import HttpApi from "i18next-http-backend";

i18n
  .use(HttpApi)
  .use(initReactI18next )
  .use(Languagedetector)
  .init({
    fallbackLng:'en',
    // returnObjects=true,
    // debug: true,
    
    // detection:{
    //   order:["localStorage",'cookie', 'htmlTag', 'navigator', 'path', 'subdomain'],
    //   caches:["localStorage","cookie"],
    // },
    backend:{
      loadPath:"/locales/{{lng}}/translation.json",
    },
    react:{
      useSuspense:false
    }
  })

  export default i18n
