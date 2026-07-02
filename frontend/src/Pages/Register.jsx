import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";
import React from "react";
export default function Register() {
  const navigate = useNavigate();

  // Handle Sucess
  const handleSuccess = async (credentialResponse) => {
    // google login
    try {
      const res = await axios.post("http://localhost:3000/googlelogin", {
        token: credentialResponse.credential,
      });

      console.log(credentialResponse);
    } catch (error) {
      console.log(error);
      alert("LOgin Fail");
    }
  };

  // Facebook login
  const handleFacebookLogin = () => {
    window.FB.login(
      (response) => {
        if (response.authResponse) {
          const { accessToken, userID,email } = response.authResponse;

          

          if (response.authResponse) {
            console.log("Access Token:", response.authResponse.accessToken);
            console.log("User ID:", response.authResponse.userID);
            console.log("User ID:", response.authResponse.email);
          } else {
            console.log("User cancelled login or did not authorize.");
          }

          // Send to backend
        } else {
          console.log("User cancelled login.");
        }
      },
      { scope: "public_profile,email" },
    );
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="bg-white text-black h-[82vh] w-[30vw]">
        <img
          className=" w-[455px] h-[55px] flex justify-center bg-[#262626] pt-[13px] pb-[13px] "
          src="https://public-assets.envato-static.com/assets/logos/envato_white-1ab212390db26772c382896a9a7c97cd21bee856277fa4ab58561c2acd11f958.svg"
          height="20"
          alt="Envato Market logo"
        />

        <div className="p-[32px]">
          <div className="">
            <p className="text-[20px] flex justify-center font-bold mb-[16px] text-[#454545] notes">
              Great to have you back!
            </p>
          </div>
          <div className="gap-8">
            {/* // Google  */}
            <div className="mb-[16px] flex justify-center items-center border-2 border-solid border-[#CCCCCC] w-[357.362px] h-[40px] rounded-md  gap-3 text-[16px]  text-[#666666] ">
              {/* // Me   */}
              <div className="login-container w-900 text-[16px]  text-[#666666] ">
                <GoogleLogin onSuccess={handleSuccess} useOneTap />
              </div>
              {/* 
              <img
                className="h-[20px] w-[20px] "
                src="data:image/svg+xml,%3Csvg%20width%3D%2248%22%20height%3D%2248%22%20viewBox%3D%220%200%2048%2048%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20clip-path%3D%22url%28%23clip0_15258_34551%29%22%3E%3Cpath%20d%3D%22M24%2019.6367V28.9313H36.9163C36.3492%2031.9204%2034.6471%2034.4514%2032.0944%2036.1532L39.8835%2042.1968C44.4217%2038.0079%2047.0399%2031.8551%2047.0399%2024.546C47.0399%2022.8443%2046.8872%2021.2077%2046.6035%2019.637L24%2019.6367Z%22%20fill%3D%22%234285F4%22%2F%3E%3Cpath%20d%3D%22M10.5492%2028.5684L8.7925%2029.9131L2.57422%2034.7567C6.5233%2042.5893%2014.6172%2048.0003%2023.999%2048.0003C30.4788%2048.0003%2035.9115%2045.8621%2039.8825%2042.1968L32.0934%2036.1531C29.9552%2037.5931%2027.2279%2038.4659%2023.999%2038.4659C17.759%2038.4659%2012.4574%2034.255%2010.559%2028.5822L10.5492%2028.5684Z%22%20fill%3D%22%2334A853%22%2F%3E%3Cpath%20d%3D%22M2.57436%2013.2432C0.938084%2016.4721%200%2020.1158%200%2023.9994C0%2027.8829%200.938084%2031.5266%202.57436%2034.7556C2.57436%2034.7773%2010.5599%2028.5592%2010.5599%2028.5592C10.08%2027.1192%209.79624%2025.5921%209.79624%2023.9991C9.79624%2022.4062%2010.08%2020.879%2010.5599%2019.439L2.57436%2013.2432Z%22%20fill%3D%22%23FBBC05%22%2F%3E%3Cpath%20d%3D%22M23.9996%209.55636C27.5342%209.55636%2030.676%2010.7781%2033.1851%2013.1345L40.0577%206.2619C35.8904%202.37833%2030.4797%200%2023.9996%200C14.6179%200%206.52342%205.38908%202.57434%2013.2437L10.5597%2019.44C12.4578%2013.7672%2017.7596%209.55636%2023.9996%209.55636Z%22%20fill%3D%22%23EA4335%22%2F%3E%3C%2Fg%3E%3Cdefs%3E%3CclipPath%20id%3D%22clip0_15258_34551%22%3E%3Crect%20width%3D%2248%22%20height%3D%2248%22%20fill%3D%22white%22%2F%3E%3C%2FclipPath%3E%3C%2Fdefs%3E%3C%2Fsvg%3E"
                alt="Google"
              />
              <button>Continue with Google</button> */}
            </div>

            {/* Apple  */}
            <div className="mb-[16px] flex justify-center items-center  border-2 border-solid border-[#CCCCCC] w-[357.362px] h-[40px] rounded-md pl-[24px] pr-[24px] gap-3  text-[#666666] lin">
              <img
                className="h-[20px] w-[20px] "
                src="data:image/svg+xml,%3Csvg%20width%3D%2248%22%20height%3D%2248%22%20viewBox%3D%220%200%2048%2048%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20clip-path%3D%22url%28%23clip0_15258_34546%29%22%3E%3Cpath%20d%3D%22M43.5839%2037.4076C42.858%2039.0845%2041.9988%2040.6282%2041.0033%2042.0474C39.6463%2043.9822%2038.5352%2045.3214%2037.6789%2046.0651C36.3516%2047.2858%2034.9294%2047.9109%2033.4065%2047.9465C32.3132%2047.9465%2030.9947%2047.6354%2029.4599%2047.0043C27.9201%2046.3762%2026.5051%2046.0651%2025.2112%2046.0651C23.8542%2046.0651%2022.3988%2046.3762%2020.8421%2047.0043C19.2831%2047.6354%2018.0271%2047.9643%2017.0668%2047.9969C15.6064%2048.0591%2014.1508%2047.4161%2012.6978%2046.0651C11.7704%2045.2562%2010.6105%2043.8696%209.22087%2041.9052C7.72995%2039.8075%206.50422%2037.375%205.54395%2034.6017C4.51554%2031.6063%204%2028.7056%204%2025.8974C4%2022.6806%204.69509%2019.9062%206.08734%2017.5812C7.18153%2015.7137%208.63718%2014.2406%2010.4591%2013.1591C12.2809%2012.0777%2014.2495%2011.5266%2016.3694%2011.4913C17.5293%2011.4913%2019.0505%2011.8501%2020.9408%2012.5553C22.8258%2013.2628%2024.0361%2013.6216%2024.5667%2013.6216C24.9635%2013.6216%2026.308%2013.2021%2028.5874%2012.3656C30.7428%2011.59%2032.562%2011.2688%2034.0524%2011.3953C38.0908%2011.7212%2041.1247%2013.3132%2043.1425%2016.1812C39.5307%2018.3696%2037.7441%2021.4347%2037.7797%2025.3667C37.8123%2028.4295%2038.9233%2030.9781%2041.107%2033.0018C42.0966%2033.941%2043.2017%2034.6669%2044.4313%2035.1824C44.1646%2035.9557%2043.8832%2036.6965%2043.5839%2037.4076ZM34.322%200.96125C34.322%203.3618%2033.445%205.60318%2031.6969%207.67779C29.5873%2010.1441%2027.0357%2011.5692%2024.2687%2011.3443C24.2334%2011.0564%2024.213%2010.7533%2024.213%2010.4347C24.213%208.13022%2025.2162%205.66392%2026.9978%203.64739C27.8872%202.62638%2029.0185%201.77743%2030.3903%201.10021C31.7591%200.433087%2033.0539%200.0641546%2034.2716%200.000976562C34.3072%200.321892%2034.322%200.642829%2034.322%200.961219V0.96125Z%22%20fill%3D%22black%22%2F%3E%3C%2Fg%3E%3Cdefs%3E%3CclipPath%20id%3D%22clip0_15258_34546%22%3E%3Crect%20width%3D%2248%22%20height%3D%2248%22%20fill%3D%22white%22%2F%3E%3C%2FclipPath%3E%3C%2Fdefs%3E%3C%2Fsvg%3E"
                alt="Google"
              />
              Continue with Apple
            </div>

            {/* Facebook  */}
            <button
              className="mb-[16px] flex justify-center items-center border-2 border-solid border-[#CCCCCC] w-[357.362px] h-[40px] rounded-md pl-[24px] pr-[24px] gap-3  text-[#666666] flex justify-evenly "
              onClick={handleFacebookLogin}
            >
              {/* //  */}
              <div>
                <img
                  className="h-[20px] w-[20px] "
                  src="data:image/svg+xml,%3Csvg%20width%3D%2248%22%20height%3D%2248%22%20viewBox%3D%220%200%2048%2048%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20clip-path%3D%22url%28%23clip0_15258_34565%29%22%3E%3Cpath%20d%3D%22M48%2024C48%2010.7453%2037.2547%200%2024%200C10.7453%200%200%2010.7453%200%2024C0%2035.255%207.74912%2044.6995%2018.2026%2047.2934V31.3344H13.2538V24H18.2026V20.8397C18.2026%2012.671%2021.8995%208.8848%2029.9194%208.8848C31.44%208.8848%2034.0637%209.18336%2035.137%209.48096V16.129C34.5706%2016.0694%2033.5866%2016.0397%2032.3645%2016.0397C28.4294%2016.0397%2026.9088%2017.5306%2026.9088%2021.4061V24H34.7482L33.4013%2031.3344H26.9088V47.8243C38.7926%2046.3891%2048.001%2036.2707%2048.001%2024H48Z%22%20fill%3D%22%230866FF%22%2F%3E%3Cpath%20d%3D%22M33.3995%2031.3344L34.7464%2024H26.907V21.406C26.907%2017.5305%2028.4276%2016.0396%2032.3627%2016.0396C33.5848%2016.0396%2034.5688%2016.0694%2035.1352%2016.1289V9.48093C34.0619%209.18237%2031.4382%208.88477%2029.9176%208.88477C21.8977%208.88477%2018.2008%2012.671%2018.2008%2020.8396V24H13.252V31.3344H18.2008V47.2934C20.0574%2047.7542%2021.9995%2048%2023.9982%2048C24.9822%2048%2025.9528%2047.9395%2026.906%2047.8243V31.3344H33.3985H33.3995Z%22%20fill%3D%22white%22%2F%3E%3C%2Fg%3E%3Cdefs%3E%3CclipPath%20id%3D%22clip0_15258_34565%22%3E%3Crect%20width%3D%2248%22%20height%3D%2248%22%20fill%3D%22white%22%2F%3E%3C%2FclipPath%3E%3C%2Fdefs%3E%3C%2Fsvg%3E"
                  alt="Google"
                />
              </div>
              <button className="btn-facebook">Login with Facebook</button>

              {/* <div>Continue with Facebook</div> */}
            </button>
            {/* Email */}
            <div className="mb-[16px] flex justify-center items-center border-2 border-solid border-[#CCCCCC] w-[357.362px] h-[40px] rounded-md pl-[24px] pr-[24px] gap-3  text-[#666666] lin ">
              <img
                className="h-[20px] w-[20px] "
                src="data:image/svg+xml,%3Csvg%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20clip-path%3D%22url%28%23clip0_10676_4704%29%22%3E%3Cpath%20d%3D%22M20%204H4C2.89543%204%202%204.89543%202%206V18C2%2019.1046%202.89543%2020%204%2020H20C21.1046%2020%2022%2019.1046%2022%2018V6C22%204.89543%2021.1046%204%2020%204ZM20%206V8.9L12.65%2014.05C12.2591%2014.3213%2011.7409%2014.3213%2011.35%2014.05L4%208.9V6H20ZM4%2018V11L10.35%2015.44C11.341%2016.1327%2012.659%2016.1327%2013.65%2015.44L20%2011V18H4Z%22%20fill%3D%22%23191919%22%2F%3E%3C%2Fg%3E%3Cdefs%3E%3CclipPath%20id%3D%22clip0_10676_4704%22%3E%3Crect%20width%3D%2224%22%20height%3D%2224%22%20fill%3D%22white%22%2F%3E%3C%2FclipPath%3E%3C%2Fdefs%3E%3C%2Fsvg%3E"
                alt="Google"
              />
              Continue with Facebook
            </div>
          </div>

          {/* checkbox  */}
          <div className="gap-4">
            <label className="custom-checkbox relative top-1 ">
              <input type="checkbox" />
              <span className="checkmark"></span>
            </label>

            <span className="font-bold text-[#383838] text-[15px]  notes">
              Yes to creative inspo in your inbox.
            </span>
            <span className="mb-4 text-[#383838] text-[15px] pl-2 notes">
              Fresh tutorials, trends, tools (and no boring bits).
            </span>

            <p className="text-[14px] mb-4 text-[#7C7C7D] notes">
              You can unsubscribe at any time.
            </p>

            <p className="text-[16px] text-[#7C7C7D] mb-2 notes pl-4">
              Already have an Envato Account?{" "}
              <button
                className="cursor-pointer text-[#0084b4] underline notes"
                onClick={() => {
                  navigate("/login");
                }}
              >
                Sign in here.
              </button>
            </p>
            <p className=" text-[#7C7C7D] mb-2">
              _____________________________________________________
            </p>

            <p className="text-[13.3px] notes text-[#7C7C7D]">
              By creating your account, you agree to our
              <span className="underline pl-1 notes text-[#7C7C7D]">
                Terms & policies.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
