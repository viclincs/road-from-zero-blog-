
import React, { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Calculator: React.FC = () => {
  // Allow number or empty string to handle "clear" input state properly
  const [initial, setInitial] = useState<number | ''>(1000);
  const [monthly, setMonthly] = useState<number | ''>(200);
  const [rate, setRate] = useState<number | ''>(7);
  const [years, setYears] = useState<number | ''>(10);

  const data = useMemo(() => {
    // Treat empty input as 0 for calculations
    const startBalance = initial === '' ? 0 : initial;
    const monthlyContrib = monthly === '' ? 0 : monthly;
    const annualRate = rate === '' ? 0 : rate;
    const duration = years === '' ? 0 : years;

    const result = [];
    let currentBalance = startBalance;
    let totalContributed = startBalance;

    // Initial state (Year 0)
    result.push({
      year: `Year 0`,
      balance: Math.round(currentBalance),
      contributed: Math.round(totalContributed),
    });

    for (let year = 1; year <= duration; year++) {
      // Monthly Compounding Calculation
      for (let m = 0; m < 12; m++) {
        const interest = currentBalance * (annualRate / 100 / 12);
        currentBalance += interest;
        currentBalance += monthlyContrib;
        totalContributed += monthlyContrib;
      }

      result.push({
        year: `Year ${year}`,
        balance: Math.round(currentBalance),
        contributed: Math.round(totalContributed),
      });
    }
    return result;
  }, [initial, monthly, rate, years]);

  const handleInputChange = (setter: React.Dispatch<React.SetStateAction<number | ''>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '') {
      setter('');
    } else {
      const parsed = parseFloat(value);
      setter(isNaN(parsed) ? '' : parsed);
    }
  };

  const finalBalance = data.length > 0 ? data[data.length - 1].balance : 0;
  const finalContributed = data.length > 0 ? data[data.length - 1].contributed : 0;

  return (
    <div className="bg-white dark:bg-stone-900 p-6 md:p-8 rounded-xl shadow-sm border border-stone-100 dark:border-stone-800 transition-colors duration-300">
      <h3 className="font-serif text-2xl mb-6 text-stone-800 dark:text-stone-100">Compound Interest Calculator</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-1">Initial Investment</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-stone-400">$</span>
              <input
                type="number"
                value={initial}
                onChange={handleInputChange(setInitial)}
                className="w-full pl-8 pr-3 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-md text-stone-900 dark:text-stone-100 focus:bg-white dark:focus:bg-stone-900 focus:ring-warm-clay focus:border-warm-clay transition-colors"
                placeholder="0"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-1">Monthly Contribution</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-stone-400">$</span>
              <input
                type="number"
                value={monthly}
                onChange={handleInputChange(setMonthly)}
                className="w-full pl-8 pr-3 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-md text-stone-900 dark:text-stone-100 focus:bg-white dark:focus:bg-stone-900 focus:ring-warm-clay focus:border-warm-clay transition-colors"
                placeholder="0"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-1">Annual Interest Rate (%)</label>
            <input
              type="number"
              value={rate}
              onChange={handleInputChange(setRate)}
              className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-md text-stone-900 dark:text-stone-100 focus:bg-white dark:focus:bg-stone-900 focus:ring-warm-clay focus:border-warm-clay transition-colors"
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-1">Years to Grow</label>
            <input
              type="number"
              value={years}
              onChange={handleInputChange(setYears)}
              className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-md text-stone-900 dark:text-stone-100 focus:bg-white dark:focus:bg-stone-900 focus:ring-warm-clay focus:border-warm-clay transition-colors"
              placeholder="0"
            />
          </div>
        </div>

        <div className="bg-stone-50 dark:bg-stone-800 p-6 rounded-lg flex flex-col justify-center items-center text-center transition-colors">
            <p className="text-stone-500 dark:text-stone-400 font-medium mb-2">Future Value</p>
            <h4 className="text-4xl font-serif font-bold text-warm-clay">
              ${finalBalance.toLocaleString()}
            </h4>
            <p className="text-sm text-stone-400 mt-2">
              Total Contributed: ${finalContributed.toLocaleString()}
            </p>
            <div className="mt-4 text-xs text-stone-400">
               *Calculation based on monthly compounding.
            </div>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#9c6644" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#9c6644" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e7e5e4" />
            <XAxis 
                dataKey="year" 
                tick={{fontSize: 12, fill: '#78716c'}} 
                axisLine={false} 
                tickLine={false} 
                minTickGap={30}
            />
            <YAxis 
                tick={{fontSize: 12, fill: '#78716c'}} 
                axisLine={false} 
                tickLine={false} 
                tickFormatter={(value) => `$${value/1000}k`} 
            />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--tooltip-bg, #fff)', border: '1px solid #e7e5e4', borderRadius: '8px' }}
              itemStyle={{ color: '#44403c' }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, 'Balance']}
            />
            <Area type="monotone" dataKey="balance" stroke="#9c6644" fillOpacity={1} fill="url(#colorBalance)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Calculator;
