
import React, { useState } from 'react'
import "./Valantine.css"

export default function Valantine() {

    const [accepted, setAccepted] = useState(false);

    const [noPosition, setPosition] = useState({
        top: "0px",
        left: "0px"
    });

    const moveNoButton = () => {

        const x = Math.random() * 200 - 100;
        const y = Math.random() * 150 - 75;

        setPosition({
            top: `${y}px`,
            left: `${x}px`
        });
    };

    return (
        <div id='body'>

            <div id='Main-container'>

                {!accepted ? (
                    <>
                        <p id='Discription'>
                            Will you be my Valentine? 💖
                        </p>

                        <div className='buttons_container'>

                            <button
                                id='yes_button'
                                onClick={() => setAccepted(true)}
                            >
                                Yes 💘
                            </button>

                            <button
                                id='no_button'
                                onMouseEnter={moveNoButton}
                                onTouchStart={(e) => {
                                    e.preventDefault();
                                    moveNoButton();
                                }}
                                onClick={moveNoButton}
                                style={{
                                    transform: `translate(${noPosition.left}, ${noPosition.top})`,
                                    touchAction: "none"
                                }}
                            >
                                No 💔
                            </button>

                        </div>
                    </>
                ) : (
                    <div>
                        <h2 id='confirm_text'>
                            Yes I knew it..💖
                        </h2>
                    </div>
                )}

            </div>

        </div>
    )
}
