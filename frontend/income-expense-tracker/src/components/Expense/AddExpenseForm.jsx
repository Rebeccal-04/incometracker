import React, { useState } from "react";
import input from "../inputs/input";
import EmojiPickerPopup from "../EmojiPickerPopup";

const AddExpenseForm=({onAddExpense})=>{
    const [income, setIncome]=useState({
        catagory:"",
        amount:"",
        date:"",
        icon:"",
    });

    const handleChange=(key, value)=>setIncome({...income, [key]:value});

    return(
        <div>
            <EmojiPickerPopup
            icon={income.icon}
            onSelect={(selectedIcon)=>handleChange("icon", selectedIcon)}
            />
            
            <label>Catagory</label><br/><br/>
            <input
            value={income.catagory}
            onChange={({target})=>handleChange("catagory", target.value)}
            placeholder="Rent, Groceries,etc"
            type="text"
            /><br/><br/>

            <label>Amount</label><br/><br/>
            <input
            value={income.amount}
            onChange={({target})=>handleChange("amount", target.value)}
            placeholder="amount"
            type="number"
            /><br/><br/>

            <label>Date</label><br/>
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
                onClick={()=>onAddExpense(income)}
                >
                    Add Expense
                </button>
            </div>
        </div>
    );
};

export default AddExpenseForm;