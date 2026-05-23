import Image from "next/image";
import { Calculadora } from "../components/Calculadora";

const Home = () =>{

  return(
    <div className="relative w-screen h-screen m-0 p-0 flex justify-around items-center">
      <Image
        src='/background.jpg'
        alt="BackGround"
        fill
        className="object-cover"
      />
      <main className="fixed">
        <Calculadora/>
      </main>
    </div>
  );

}

export default Home;