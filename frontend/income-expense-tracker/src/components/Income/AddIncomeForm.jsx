import React, { useState } from 'react';
import input from '../inputs/input';
import EmojiPickerPopup from '../EmojiPickerPopup';

const AddIncomeForm=({onAddIncome})=>{

    const [income, setIncome]=useState({
        source:"",
        amount:"",
        date:"",
        icon:"",
    });

    const handleChange=(key, value)=>setIncome({...income,[key]:value});
    return(
        <div>

            <EmojiPickerPopup
            icon={income.icon}
            onSelect={(selectedIcon)=>handleChange("icon", selectedIcon)}
            />
            <label>Income Source</label><br/><br/>
            <input
            value={income.source}
            onChange={({target})=>handleChange("source", target.value)}
            placeholder="Salary,Freelance, etc"
            type="text"
            /> <br/><br/>
           <label>Amount</label><br/><br/>
           <input
            value={income.amount}
            onChange={({target})=>handleChange("amount", target.value)}
            placeholder="amount"
            type="number"
            /><br/><br/>

           <label>Date</label><br/><br/>
           <input
            value={income.date}
            onChange={({target})=>handleChange("date", target.value)}
            placeholder="date"
            type="date"
            /><br/><br/>

            <div className="flex justify-end mt-6">
                <button
                type="button"
                className="add-btn add-btn-fill"
                onClick={()=>onAddIncome(income)}
                >
                    Add Income
                </button>
            </div>
        </div>
    );
};

export default AddIncomeForm;