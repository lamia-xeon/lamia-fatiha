import { CheckList, DetailCard, IconList } from "./DetailCard";
import { pocketx } from "@/data/projects";

export default function PocketXStudy() {
  return (
    <>
      <DetailCard title="Overview" className="lg:col-span-4">
        <p className="font-display text-xl leading-snug sm:text-2xl">PocketX is an ERP application I work on in my job. It covers HR, sales, purchase, order and supply chain operations in one app.</p>
        <p className="mt-4 text-muted">I also support its internal HR users, particularly with attendance and employee data.</p>
        <p className="mt-6 font-medium text-accent">My role: Software Engineer</p>
      </DetailCard>
      <DetailCard title="Business modules" className="lg:col-span-2"><IconList items={pocketx.features} /></DetailCard>
      <DetailCard title="Implementation" className="lg:col-span-2">
        <CheckList items={["GraphQL API integration with Apollo Client", "Role-based access control", "Location-based services", "Reusable UI components and efficient data handling"]} />
      </DetailCard>
      <DetailCard title="Development" className="lg:col-span-2">
        <CheckList items={["Developed the application from its initial implementation", "Built ERP modules to business requirements", "Collaborated with senior engineers, QA and support teams"]} />
      </DetailCard>
      <DetailCard title="Release and support" className="lg:col-span-2">
        <CheckList items={["Took the application through production release", "Prepare builds and publish updates on Google Play", "Maintain, test, fix bugs and resolve production issues", "Support internal users of the HR module"]} />
      </DetailCard>
    </>
  );
}
