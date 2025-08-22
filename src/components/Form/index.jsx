import { useState } from "react";

function FormCustom() {

    const [formCustom, setFormCustom] = useState({
        fullname: "",
        address: "",
        email: "",
        password: ""
    })

    const [error, setError] = useState(false);
    const validate = () => {
        setError(false);
        if(!formCustom.fullname.trim()) {
            alert("Tên không được để trống");
            setError(true);
        }
        else if(!formCustom.address.trim()) {
            alert("Địa chỉ không được để trống");
            setError(true);
        }
        else if(!formCustom.email.trim()) {
            alert("Tài khoản không được để trống");
            setError(true);
        }
        else if(!formCustom.password.trim()) {
            alert("Mật khẩu không được để trống");
            setError(true);
        }
        return error === false;
    };


    const handleOnchange = (e) => {
        setFormCustom({...formCustom, [e.target.name]: e.target.value})
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if(validate()){
            alert("Bạn đã đăng ký tài khoản thành công")
        }
    }
    console.log("fullname là: " + formCustom.fullname)
    console.log("address là: " + formCustom.address)
    console.log("email là: " + formCustom.email)
    console.log("password là: " + formCustom.password)
    console.log("=========================================")
    return (
        <>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="name">Tên</label>
                    <input id="name" value={formCustom.fullname} onChange={handleOnchange} name="fullname"></input>
                </div>
                <div>
                    <label htmlFor="address">Địa chỉ</label>
                    <input id="address" value={formCustom.address} onChange={handleOnchange} name="address"></input>
                </div>
                <div>
                    <label htmlFor="account">Tài khoản</label>
                    <input id="account" value={formCustom.email} onChange={handleOnchange} name="email"></input>
                </div>
                <div>
                    <label htmlFor="password">Mật khẩu</label>
                    <input id="password" value={formCustom.password} onChange={handleOnchange} name="password"></input>
                </div>
                <input type="submit"/>
            </form>
            <div>
                
            </div>
        </>
    )
}

export default FormCustom;