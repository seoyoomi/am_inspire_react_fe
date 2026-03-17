import { useState } from "react";
import api from "../../api/axios"
import { useNavigate } from "react-router-dom";

const ForcastPage = () => {

    consst [base_time, setBase_time] = useState("");
    consst [base_date, setBase_date] = useState("");
    consst [beach_num, setBeach_num] = useState("");

    const moveUrl = useNavigate();

    const forcastHandler = async (base_time,base_date,beach_num) => {
        await api.post("/forcast/list", {
            base_time, base_date, beach_num
        })
        .then(response => {
            // console.log(response.data);
            moveUrl("/forcast/list", {
                state : response.date
            })
        })
        .catch(err => {
            console.log(err);
        })
    }

    return (
        <div>
        <input  type="text"
                placeholder="예보시간"
                value={base_time}
                onChange={(e) => setBase_time(e.target.value)} /><br/>
        <input  type="text"
                placeholder="예보날짜"
                value={base_date}
                onChange={(e) => setBase_date(e.target.value)} /><br/>
        <input  type="text"
                placeholder="해변번호"
                value={beach_num}
                onChange={(e) => setBeach_num(e.target.value)} /><br/>

        <button onClick={(e) => forcastHandler(base_time,base_date,beach_num)}>예보정보 요청</button>
        <button onClick={(e) => moveChat}></button>
        
        </div>
    );
}

export default ForcastPage;