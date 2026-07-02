export const LoadFacebookSDK = () => {
  return new Promise((resolve) => {
    // Already loaded
    if (window.FB) {
      resolve(window.FB);
      return;
    }

    window.fbAsyncInit = function () {
      window.FB.init({
        appId: "1323906843280779",
        cookie: true,
        xfbml: true,
        version: "v23.0",
      });

      resolve(window.FB);
    };

    const script = document.createElement("script");
    script.src = "https://connect.facebook.net/en_US/sdk.js";
    script.async = true;
    script.defer = true;

    console.log("You Choose your Facebook Account")

    document.body.appendChild(script);
  });
};