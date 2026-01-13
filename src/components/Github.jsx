import React, { useEffect, useState } from 'react'
import '../App.css'
import axios from 'axios';
import GithubCard from './GithubCard.jsx';

const Github = () => {
    const [data,setData] = useState([]);
    const [repo,setRepo] = useState([]);
    async function getUserInfo(){
        try{
            const response = await axios.get("https://api.github.com/users/vivek3658");
            setData(response.data);
            return response.data;
        }catch(err){
            console.log("Error: "+err);
        }
    }
    async function fetchRepo(){
        try{
            const response = await axios.get("https://api.github.com/users/vivek3658/repos");
            setRepo(response.data);
            return response.data;
        }catch(err){
           console.log("Error: "+err);  
        }
    }
    useEffect(()=>{
         getUserInfo();
         fetchRepo();
    },[]);
  return (
    <div className='github-section'>
        <div className='github-header'>
        <img src="https://i.pinimg.com/1200x/97/cb/12/97cb12c0c2a5bb62c2d6fdcb9dfd0428.jpg" alt="" className='github-logo'/>
        <h3>Github</h3>

        </div>
        <h3>{data.login}</h3>
        <GithubCard title={data.name} description={data.bio} extra={`Followers: ${data.followers}`}/>
        <br />
        <h4>Repositories</h4>
        <div className='repos'>

        {repo.map(repo =>(
            <GithubCard key={repo.id} title={repo.name} description={repo.description} extra={`${repo.stargazers_count}`}/>
        ))}
        </div>

    </div>
  )
}

export default Github