const User = ({user}) => {

    const {username, email, country, photo} = user;
    
    return (
        <div className="border-2 border-amber-200 rounded-b-xl p-2.5 space-y-2.5">
            <img src={photo} alt="" />
            <h2 className="text-2xl font-medium ">user name: {username ? username: 'invaid name'}</h2>
            <p>country: {country ? country: 'invalid country'}</p>
            <p className="text-[13px] font-normal text-gray-500 text-center">email address: {email ? email: 'ínvalid email'}</p>
        </div>
    );
};

export default User;