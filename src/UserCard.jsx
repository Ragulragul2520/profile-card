const userData = [
    {
        name: "John",
        city: "Singapore",
        description: "React developer",
        skills : ["UI/UX","Front-end developer", "HTML", "CSS", "Java Script",
        "React", "Tailwind.css", "Bootstrap", ".Net" ],
        online : true,
        profile : "images/img1.jpg",
    },
    {
        name : "James",
        city : "London",
        description : "Full stack developer",
        skills : ["HTML","CSS","Java Script","Tailwind","Bootstrap","React","SQL","Mongo.db","Node.js","API" ],
        online : false,
        profile : "images/img2.jpg",
    },
    {
        name : "Yusy",
        city : "Malaysia",
        description : "Mern stack developer",
        skills : ["HTML", "CSS", "Java Script", "Tailwind", "Bootstrap", "React", "SQL", "Mongo.db", "Node.js", "API" ],
        online : false,
        profile : "images/img3.jpg",
    },
    {   
        name : "Jack",
        city : "New Zealand",
        description : "Back-End developer",
        skills : ["SQL", "Mongo.db", "Node.js", "API","C#" , ".Net", "Java", "Spring Boot", "Microservices","Python" ],
        online : true,
        profile : "images/img4.jpg",
    },{
        name: "John",
        city: "Singapore",
        description: "React developer",
        skills : ["UI/UX","Front-end developer", "HTML", "CSS", "Java Script",
        "React", "Tailwind.css", "Bootstrap", ".Net" ],
        online : false,
        profile : "images/img1.jpg",
    },{
        name: "John",
        city: "Singapore",
        description: "React developer",
        skills : ["UI/UX","Front-end developer", "HTML", "CSS", "Java Script",
        "React", "Tailwind.css", "Bootstrap", ".Net" ],
        online : true,
        profile : "images/img3.jpg",
    },{
        name: "John",
        city: "Singapore",
        description: "React developer",
        skills : ["UI/UX","Front-end developer", "HTML", "CSS", "Java Script",
        "React", "Tailwind.css", "Bootstrap", ".Net" ],
        online : false,
        profile : "images/img2.jpg",
    },
    {
        name: "John",
        city: "Singapore",
        description: "React developer",
        skills : ["UI/UX","Front-end developer", "HTML", "CSS", "Java Script",
        "React", "Tailwind.css", "Bootstrap", ".Net" ],
        online : false,
        profile : "images/img3.jpg",
    }
];


function User({name, city, description, skills, profile, online}){
    return <div className="card-container">
        <span className={online?"status online":"status offline"}>{online?"Online":"Offline"}</span>
        <img className={online?"img on":"img off"} src={profile} alt="User" title="users"/>
        <h3>{name}</h3>
        <h3>{city}</h3>
        <p>{description}</p>
        <div className="button">
            <button className="primary">Message</button>
            <button className="primary outline">Following</button>
        </div>
        <div className="skills">
            <h6>Skills</h6>
            <ul>
                {skills.map((skills, index) =>(
                    <li key={index}>{skills}</li>
                ))}
            </ul>
        </div>
    </div>
}

const UserCard = () =>{
return <>
    {
        userData.map((users, index)=> (
            <User key={index} 
            name={users.name}
            city={users.city}
            online={users.online}
            description={users.description}
            skills={users.skills}
            profile={users.profile}
            />
        ))
    }
    </>
}

export default UserCard;

//  <User name="James" city="Singapore" description="React developer" skills = {["UI/UX","Front-end developer", "HTML", "CSS", "Java Script",
//      "React", "Tailwind.css", "Bootstrap", ".Net" ]} online={true} profile="images/img1.jpg" />
   