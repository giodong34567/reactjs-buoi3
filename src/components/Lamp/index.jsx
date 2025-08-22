import { useState } from "react";

function Lamp(){
    const [isOn, setIsOn] = useState(false);
    const toggle = () =>{
        setIsOn(prep => !prep);
    };

    return (
        <div>
            <button onClick={toggle}>
                {isOn ? "Tắt": "Bật"}
            </button>
            <h1>
                {isOn ? "đèn đang bật" : "Đèn đang tắt"}
            </h1>
        </div>
    )
}

export default Lamp;