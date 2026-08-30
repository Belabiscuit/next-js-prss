import React from 'react';
import LoginForm from '../_components/loginform';

const loginPage = () => {
    return (
         <>
      <div className="flex min-h-screen items-center justify-center">
        <div className=" bg-red-500 w-full max-w-md space-y-6 rounded-lg border p-8 shadow-lg">

          <div className="space-y-2 text-center ">
            <h1 className="text-3xl font-bold">Welcome Back!</h1>
            <p className="text-black-800 font-bold">
              Enter your credentials to access your account
            </p>
          </div>

          
          <LoginForm/>

        </div>
      </div>
    </>

    );
};

export default loginPage;