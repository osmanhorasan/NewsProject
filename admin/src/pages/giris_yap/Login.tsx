import React, { useState } from 'react';

const Login = () => {
  const [user, setUser] = useState<{ email: string; password: string }>({ email: '', password: '' });
  const [error, setError] = useState<string>();
  
  const onchange = () => {
    if (user.email === "osman" && user.password === "123456") {
      window.localStorage.setItem("user", JSON.stringify(user));
      window.location.href = "/kullanici";
    } else {
      setError("Kullanıcı Bilgileri Hatalı");
    }
  };

  return (
    <div>
      <section className="tw-text-gray-600 tw-body-font">
        <div className="tw-container tw-px-5 tw-py-24 tw-mx-auto tw-flex tw-flex-wrap tw-items-center tw-justify-center">
          <div className="tw-bg-gray-100 tw-rounded-lg tw-p-8 tw-flex tw-flex-col tw-w-full tw-max-w-96">
            <h2 className="tw-text-gray-900 tw-text-lg tw-font-medium tw-title-font tw-mb-5">Giriş Yap</h2>
            <div className="tw-relative tw-mb-4">
              <label htmlFor="email" className="tw-leading-7 tw-text-sm tw-text-gray-600">E-Posta</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                onChange={(e) => setUser({ ...user, email: e.target.value })}
                className="tw-w-full tw-bg-white tw-rounded tw-border tw-border-gray-300 tw-focus:border-indigo-500 tw-focus:ring-2 tw-focus:ring-indigo-200 tw-text-base tw-outline-none tw-text-gray-700 tw-py-1 tw-px-3 tw-leading-8 tw-transition-colors tw-duration-200 tw-ease-in-out" 
              />
            </div>
            <div className="tw-relative tw-mb-4">
              <label htmlFor="password" className="tw-leading-7 tw-text-sm tw-text-gray-600">Şifre</label>
              <input 
                type="password" 
                id="password" 
                name="password" 
                onChange={(e) => setUser({ ...user, password: e.target.value })}
                className="tw-w-full tw-bg-white tw-rounded tw-border tw-border-gray-300 tw-focus:border-indigo-500 tw-focus:ring-2 tw-focus:ring-indigo-200 tw-text-base tw-outline-none tw-text-gray-700 tw-py-1 tw-px-3 tw-leading-8 tw-transition-colors tw-duration-200 tw-ease-in-out" 
              />
            </div>
            <button 
              className="tw-text-white tw-bg-indigo-500 tw-border-0 tw-py-2 tw-px-8 tw-focus:outline-none tw-hover:bg-indigo-600 tw-rounded tw-text-lg"
              onClick={onchange}
            >
              Giriş Yap
            </button>
            <p className="tw-text-xs tw-text-red-500 tw-mt-3">{error}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Login;
