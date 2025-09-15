function Userpreview({value}){
    return(
        <div>
            <h2>Identity Card</h2>
            <h3>Company name:{value.companyName}</h3>
            <h3>Name:{value.Name}</h3>
            <h3>Company address:{value.Companyaddress}</h3>
            <h3>Position:{value.position}</h3>
            <h3>Email:{value.EmployeeEmail}</h3>
            <h3>Phone Number:{value.phonenumber}</h3>
    
        {value.photo&&(
            <div>
                <h2>photo</h2>
                <img src="{URL.createObjectURL(value.photo)}"
                alt="Employee"
                style={{width:"150px",height:"150px",borderRadius:"8px",objectFit:"cover"}}
                />
            </div>
        )}
        </div>
    )
}
export default Userpreview;