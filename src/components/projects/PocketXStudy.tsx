import { Block, List } from "./ProjectDetails";
import Chips from "@/components/ui/Chips";
import { pocketx } from "@/data/projects";

export default function PocketXStudy() {
  return (
    <>
      <Block title="Product overview">
        <p>PocketX is the ERP mobile application of Xeon Technology Limited. It covers HR, sales, purchase, order and supply chain operations in one app. I also support its internal HR users, particularly with attendance and employee data.</p>
        <p className="mt-3 text-muted">My role: Software Engineer.</p>
      </Block>
      <Block title="Business modules"><Chips items={pocketx.features} /></Block>
      <Block title="Technical implementation">
        <List items={["GraphQL API integration with Apollo Client", "Role-based access control", "Location-based services", "Reusable UI components and efficient data handling"]} />
      </Block>
      <Block title="Engineering responsibilities">
        <List items={["Developed the application from its initial implementation", "Built ERP modules to business requirements", "Collaborated with senior engineers, QA and support teams"]} />
      </Block>
      <Block title="Production and maintenance">
        <List items={["Took the application through production release", "Prepare builds and publish updates on Google Play", "Maintain, test, fix bugs and resolve production issues", "Support internal users of the HR module"]} />
      </Block>
      <Block title="Technology"><Chips items={pocketx.stack} /></Block>
    </>
  );
}
