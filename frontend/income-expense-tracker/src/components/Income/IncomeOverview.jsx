import React, { useEffect, useState } from 'react';
import { LuPlus } from 'react-icons/lu';
import CustomBarChart from '../Charts/CustomBarChart';
import { prepareIncomeBarChartData } from '../../utils/helper';


const IncomeOverview =({transactions,onAddIncome})=>{
    const [chartData, setChartData]=useState([]);

    useEffect(()=>{
        const result= prepareIncomeBarChartData(transactions);
        setChartData(result);

        return()=>{};
    }, [transactions]);

    return(
        <div>
        <div className="card">
        <div className="flex items-center justify-between">
        <div className="">
            <h5 className="text-lg">Income OverView</h5>
            <p className="text-xs text-gray-400 mt-0.5">
                Add Your Income Details
            </p>
        </div>

            <button className="add-btn" onClick={onAddIncome}>
            <LuPlus className="text-lg"/> 
            Add Income
            </button>
            </div>
            </div><br/><br/>
            <img className="w-500 h-100" alt="AddIncome"src="/src/assets/images/AddIncome1.jpg">
            
            </img><br/>
            </div>
        

        
    );
     
};

export default IncomeOverview;