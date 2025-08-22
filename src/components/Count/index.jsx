import { useState } from "react";

function Count(){
    const [cnt, setCNT] = useState(0);

    const increment = () =>{
        setCNT(cnt + 1);
        setCNT(prep => prep + 1)
    }

    return(
        <>
            <button onClick={increment}>Tăng</button>
            <h1>Giá trị: {cnt}</h1>
        </>
    )

}

export default Count;