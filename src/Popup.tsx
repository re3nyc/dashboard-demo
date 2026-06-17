import { useState, useEffect } from 'react';


function Popup() {
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        setShowPopup(true);
    }, []); // Empty dependency array = runs only on mount

    return (
        <>
            <div>
                {showPopup && (
                    <div className="popup">
                        <h2 className="popupTitle">Hi trop and bobbi,</h2>
                        <p>I made this over the past few hours, so this is not by <i>best</i> work, but I think it is pretty good. I didn't include all of the modules or icons, because it would have been very tedious, but I including some of them to show that I could do it. If you have any other questions, please let me know, because I would really like this position.</p>
                        <button className="popupButton" onClick={() => setShowPopup(false)}>Close</button>
                    </div>
                )}
            </div>
        </>
    );
}

export default Popup;

3