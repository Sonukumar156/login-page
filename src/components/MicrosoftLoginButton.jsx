import { useMsal } from "@azure/msal-react";

function MicrosoftLoginButton({ onSuccess }) {
  const { instance } = useMsal();

  const handleMicrosoftLogin = async () => {
    try {
      const response = await instance.loginPopup({
        scopes: ["user.read"],
      });

      onSuccess(response);
    } catch (error) {
      console.error("Microsoft Login Error:", error);
    }
  };

  return (
    <button
      onClick={handleMicrosoftLogin}
      className="flex items-center justify-center gap-3 w-full bg-white border border-gray-300 rounded-lg py-2 px-4 shadow-sm hover:shadow-md transition cursor-pointer"
    >
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
        className="w-5 h-5"
        alt="Microsoft"
      />
      <span className="text-gray-700 font-medium">Continue with Microsoft</span>
    </button>
  );
}

export default MicrosoftLoginButton;
