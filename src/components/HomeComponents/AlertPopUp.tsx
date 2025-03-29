import React, { useEffect } from "react";

interface IPropsCookiePopup {
    showCookieAlert: boolean;
    setShowCookieAlert: (val: boolean) => void;
}

const AlertPopUp = ({ showCookieAlert, setShowCookieAlert }: IPropsCookiePopup) => {

    const setCookie = (name: string, value: string, days: number) => {
        const expires = new Date();
        expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
        document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
    };

    const handleAccept = () => {
        setCookie('userConsent', 'accepted', 365);
        setShowCookieAlert(!showCookieAlert);
    };

    const handleReject = () => {
        localStorage.setItem('userConsent', 'rejected');
        setShowCookieAlert(!showCookieAlert);
    };

    useEffect(() => {
        const consent = localStorage.getItem('userConsent');
        if (consent === 'accepted' || consent === 'rejected') {
            setShowCookieAlert(false);
        } else {
            setShowCookieAlert(true);
        }
    }, []);

    return (
        <div className="w-full py-5 fixed top-[0] left-[0] h-[100%] flex justify-center items-center bg-[rgba(0,_0,_0,_0.8)] z-[9999999]">
            {/* Cookie Alert Popup */}
            <div className="lg:w-[42%] w-[80%] mx-auto bg-white border-2 border-[#595959]-800 rounded-sm px-[15px] pt-[30px] pb-[30px] shadow-lg">
                <h2 className="text-2xl text-[#5a5a5a] text-center mb-4 text-[25px]" style={{ fontFamily: "var(--AvenirLTStd-Medium)" }}>We Use Cookies</h2>

                <p className="text-[#4f4f4f]-200 text-center mb-16">
                    We use cookies, including from our partners, to enhance and personalise your experience. Accept all cookies
                    below, or select "Manage Cookies" to view our Cookie Policy and choose which cookies we can use.
                </p>

                <div className="flex flex-col sm:flex-row gap-5 justify-center">
                    <button className="px-6 py-3 rounded text-[16px] hover:bg-gray-50 transition-colors text-gray-700" style={{ border: "2px solid #7b7b7b", letterSpacing: "0.5px" }} onClick={handleReject}>
                        Reject cookies
                    </button>

                    <button className="px-6 py-3 bg-[--red-color] text-[16px] text-[#fff1ed] rounded hover:bg-[#da0603]-700 transition-colors" style={{ letterSpacing: "0.5px" }} onClick={handleAccept}>
                        Accept all cookies
                    </button>
                </div>
            </div>
        </div>
    );
}

export default AlertPopUp;