

function Temperature({value, unit}){

    const getStatus = () => {
        if (unit ==='C' && value > 30 || unit==='F' && value > 86) return 'Hot';
        if (unit ==='C' && value < 10 || unit==='F' && value < 50) return 'Cold';
        return 'Moderate';
    };

    const status = getStatus();


    return(
        <div className={unit==='C' && value > 30 || unit==='F' && value > 86 
            ? "hot"
            : unit==='C' && value < 10 || unit==='F' && value < 50 
                ? "cold"
                : "moderate"
             
        }>
            <p>Temperature: {value}°{unit} ({status})</p>
        </div>

    )
}

export default Temperature