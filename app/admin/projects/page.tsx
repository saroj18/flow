import { EmptyProject } from './_components/initial-project';
import { ProjectForm } from './_components/project-create-form';
import { ProjectList } from './_components/project-list';

export default function page() {
  return (
    <div className="w-full">
      <div className="flex justify-between my-3 pr-3 ">
        <div className=" w-full"></div>
        <ProjectForm />
      </div>
      <ProjectList />
      <div className="flex items-center justify-center">
        {false && <EmptyProject />}
      </div>
    </div>
  );
}
