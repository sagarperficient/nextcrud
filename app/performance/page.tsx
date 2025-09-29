import Image from "next/image";
import homeImg from '../../public/img-blue.png';
import Hero from '../../components/hero';
import UserTable from "@/components/UserTable";

export default function Home() {
  return (
    <div>
      <Hero 
        title="Welcome to the Corporate Dashboard" 
        imgAlt="Corporate Background Image" 
        imgData={homeImg} 
      />
      <div className="p-8">
        <h2 className="text-3xl font-semibold mb-4">Performance</h2>
        <p className="mb-6">
          This dashboard provides insights into various aspects of our corporate performance, scale, and reliability.
          Use the navigation links to explore different sections.
        </p>
      </div>
      <div className="container mx-auto">
        <h2 className="text-2xl">Listed Users</h2>
        <UserTable />
      </div>
    </div>
  );
}
