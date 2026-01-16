import {} from "i18next";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";

const LangSelector = () => {
  const { i18n } = useTranslation();

  const languages = [
    { code: "en", lang: "English" },
    { code: "hi", lang: "Hindi" },
    { code: "ar", lang: "Arabic" },
  ];
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  useEffect(()=>{
    console.log(i18n.dir());
    document.body.dir===i18n.dir()
  },[i18n,i18n.language])

  return (
    <>
      <div className="">
        {languages.map((lng) => (
          <button style={{padding:"2px",margin:"2px",backgroundColor:"white",color:"yellow", border:"2",borderRaduis:"2px",borderColor:"blue"}}
            className={lng.code === i18n.language ? "selected" : "empty"}
            key={lng.code}
            onClick={() => changeLanguage(lng.code)}
          >
            {lng.lang}
          </button>
        ))}
      </div>
    </>
  );
};

export default LangSelector;
