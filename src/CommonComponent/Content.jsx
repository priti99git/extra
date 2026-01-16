import React from "react";
import { useTranslation } from "react-i18next";

const Content = ({ fil }) => {
  const { t } = useTranslation();
  // console.log(fil,"its fill");

  // const {h1,p1,p2}=t{'content'}
  return (
    <>
      <section>
        <div>
          <div className="bg-amber-100 m-3">
            {fil.length === 0 ? (
              <div>Not matched the searched value</div>
            ) : (
              fil?.map((text, index) => <p key={index}>{t(text)}</p>)
            )}
            {/* <h1 className='text-2xl text-sky-500'>{t('content.contentH1')}</h1>
      <p className='text-xl text-sky-400 mt-2'>{t("content.contentP1")}</p>
      <p className='text-xl text-sky-300 mt-2'>{t("content.contentP2")}</p> */}
          </div>
        </div>
      </section>
    </>
  );
};

export default Content;
