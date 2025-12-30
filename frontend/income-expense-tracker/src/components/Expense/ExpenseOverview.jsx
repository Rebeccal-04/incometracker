import React, { useEffect, useState } from "react";
import {LuPlus} from "react-icons/lu"

import { prepareExpenseLineChartData } from "../../utils/helper";



 const ExpenseOverview=({transactions,onExpenseIncome})=>{
    const [chartData, setChartData]=useState([]);

    useEffect(()=>{
        const result=prepareExpenseLineChartData(transactions);
        setChartData(result);

        return()=>{};
    },[transactions]);
  
    return(
        <div>
        <div className="card">
            <div className="flex items-center justify-between">
            <div className="">
                <h5 className="text-lg">Expense OverView</h5>
                <p className="text-xs text-gray-400 mt-0.5">
                    Add Your Expense Details
                </p>
            </div>

            <button className="add-btn" onClick={onExpenseIncome}>
                <LuPlus className="text-lg"/>
            Add Expense
            </button>
            </div>
        </div><br/><br/>
        <img className="w-500 h-100" alt="Expense"src="/src/assets/images/expense.png">
            </img><br/>
        </div>
    );
 };

export default ExpenseOverview;