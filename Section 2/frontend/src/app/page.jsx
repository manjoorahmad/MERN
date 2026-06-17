import Card from '@/components/Card';
import MyButton from '@/components/MyButton';
import React from 'react'

const Home = () => {


  return (
    <div>

      {/* <Navbar /> */}

      <h1 className='text-3xl text-center font-bold mt-8'>Welcome to Homepage</h1>

      <p style={{ color: 'red', fontSize: 20 }}>Using Inline CSS in JSX</p>

      <input type="text" />
      <hr />
      <br />

      <div className='grid gap-4 grid-cols-3'>
        <Card
          title={'My Card Title 1'}
          desc={"my card description 1"}
          btnText={"Card Button 1"}
        />
        <Card
          title={'My Card Title 2'}
          desc={"my card description 2"}
          btnText={"Card Button 2"}
        />
        <Card
          title={'My Card Title 3'}
          desc={"my card description 3"}
          btnText={"Card Button 3"}
        />
      </div>

      <MyButton>Some Text</MyButton>
      <MyButton>Submit</MyButton>
      <MyButton>Next</MyButton>

      <button className='btn'>my button</button>
      <button className='loginBtn'>lets try</button>

    </div>
  )
};

export default Home;