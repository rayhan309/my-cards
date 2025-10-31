const Crad = ({users}) => {

    const {username, email, country, photo} = users;
    
    return (
        <div className="border-2 border-amber-200 p-2.5 rounded-xl space-y-2">
            <img src={photo} alt="" />
            <h2 className="text-2xl font-medium ">user name: {username ? username: 'invaid name'}</h2>
            <p>country: {country ? country: 'invalid country'}</p>
            <p className="text-[13px] font-normal text-gray-500 text-center">email address: {email ? email: 'ínvalid email'}</p>
        </div>
    );
};

export default Crad;

//   {
//     "id": 1,
//     "name": "Gilbert Hintz",
//     "company": "Russel LLC",
//     "username": "Lisette_Reinger-Williamson",
//     "email": "Donnell27@hotmail.com",
//     "address": "9285 Welch Island",
//     "zip": "21293",
//     "state": "Mississippi",
//     "country": "Slovenia",
//     "phone": "495-295-7501 x628",
//     "photo": "https://json-server.dev/ai-profiles/12.png"
//   }, 