import React, { useEffect, useState } from "react";
import {
  Card,
  CardBody,
  Avatar,
  Typography,
  Tabs,
  TabsHeader,
  Tab,
  Tooltip,
} from "@material-tailwind/react";
import {
  HomeIcon,
  ChatBubbleLeftEllipsisIcon,
  Cog6ToothIcon,
  PencilIcon,
} from "@heroicons/react/24/solid";
import { ProfileInfoCard } from "@/widgets/cards";

export function Profile() {
  const [professor, setProfessor] = useState(null);
  const [activeTab, setActiveTab] = useState("info");

  useEffect(() => {
    const storedProfessorData = localStorage.getItem("professorData");
    if (storedProfessorData) {
      setProfessor(JSON.parse(storedProfessorData));
    }
  }, []);

  if (!professor) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className="relative mt-8 h-72 w-full overflow-hidden rounded-xl bg-[url('/img/student-background.png')] bg-cover bg-center">
        <div className="absolute inset-0 h-full w-full bg-gray-900/75" />
      </div>
      <Card className="mx-3 -mt-16 mb-6 lg:mx-4 border border-blue-gray-100">
        <CardBody className="p-4">
          <div className="mb-10 flex items-center justify-between flex-wrap gap-6">
            <div className="flex items-center gap-6">
              <Avatar
                src={professor.imageUrl}
                alt={professor.name}
                size="xl"
                variant="rounded"
                className="rounded-lg shadow-lg shadow-blue-gray-500/40"
              />
              <div>
                <Typography variant="h5" color="blue-gray" className="mb-1">
                  {professor.name}
                </Typography>
              </div>
            </div>
            <div className="w-96">
              <Tabs value={activeTab}>
                <TabsHeader>
                  <Tab value="info" onClick={() => setActiveTab("info")}>
                    <HomeIcon className="-mt-1 mr-2 inline-block h-5 w-5" />
                    Info
                  </Tab>
                  <Tab value="semesters" onClick={() => setActiveTab("semesters")}>
                    <ChatBubbleLeftEllipsisIcon className="-mt-0.5 mr-2 inline-block h-5 w-5" />
                    Semesters
                  </Tab>
                  <Tab value="settings" onClick={() => setActiveTab("settings")}>
                    <Cog6ToothIcon className="-mt-1 mr-2 inline-block h-5 w-5" />
                    Settings
                  </Tab>
                </TabsHeader>
              </Tabs>
            </div>
          </div>
          {activeTab === "info" && (
            <div className="grid-cols-1 mb-12 grid gap-12 px-4 lg:grid-cols-2 xl:grid-cols-3">
              <div>
                <Typography variant="h6" color="blue-gray" className="mb-3">
                  Personal Information
                </Typography>
                <ProfileInfoCard
                  title="Professor Details"
                  description="Here are the professor's personal and academic details."
                  details={{
                    "Full Name": professor.name,
                    "Subject's Name": professor.subjects?.join(", ") || professor.subject,
                    Email: professor.email,
                    Department: professor.departmentName,
                    "Professor ID": professor.professorId,
                  }}
                  action={
                    <Tooltip content="Edit Profile">
                      <PencilIcon className="h-4 w-4 cursor-pointer text-blue-gray-500" />
                    </Tooltip>
                  }
                />
              </div>
              <div>
                <Typography variant="h6" color="blue-gray" className="mb-3">
                  Academic Information
                </Typography>
                <ProfileInfoCard
                  title="Teaching Details"
                  description="Subjects and department information."
                  details={{
                    "Primary Subject": professor.subject,
                    "All Subjects": professor.subjects?.join(", ") || "Not specified",
                    Department: professor.departmentName,
                    Username: professor.username,
                  }}
                />
              </div>
            </div>
          )}
          
          {activeTab === "semesters" && (
            <div className="mb-12 px-4">
              <Typography variant="h6" color="blue-gray" className="mb-6">
                Semester Management
              </Typography>
              <Card>
                <CardBody>
                  <Typography variant="h6" color="blue-gray" className="mb-4">
                    Available Actions
                  </Typography>
                  <div className="flex flex-col gap-4">
                    <Typography color="blue-gray">
                      • View student semester records
                    </Typography>
                    <Typography color="blue-gray">
                      • Update grades and scores
                    </Typography>
                    <Typography color="blue-gray">
                      • Manage subject assignments
                    </Typography>
                    <Typography color="blue-gray">
                      • Access semester reports
                    </Typography>
                  </div>
                  <div className="mt-6">
                    <Typography variant="small" color="gray">
                      Use the "Professor Semesters" menu item to access detailed semester management.
                    </Typography>
                  </div>
                </CardBody>
              </Card>
            </div>
          )}
          
          {activeTab === "settings" && (
            <div className="mb-12 px-4">
              <Typography variant="h6" color="blue-gray" className="mb-6">
                Account Settings
              </Typography>
              <div className="grid gap-6">
                <Card>
                  <CardBody>
                    <Typography variant="h6" color="blue-gray" className="mb-4">
                      Profile Settings
                    </Typography>
                    <div className="flex flex-col gap-4">
                      <Typography color="blue-gray">
                        • Update profile picture
                      </Typography>
                      <Typography color="blue-gray">
                        • Change password
                      </Typography>
                      <Typography color="blue-gray">
                        • Update contact information
                      </Typography>
                      <Typography color="blue-gray">
                        • Notification preferences
                      </Typography>
                    </div>
                  </CardBody>
                </Card>
                <Card>
                  <CardBody>
                    <Typography variant="h6" color="blue-gray" className="mb-4">
                      Academic Settings
                    </Typography>
                    <div className="flex flex-col gap-4">
                      <Typography color="blue-gray">
                        • Subject preferences
                      </Typography>
                      <Typography color="blue-gray">
                        • Grading system settings
                      </Typography>
                      <Typography color="blue-gray">
                        • Attendance tracking options
                      </Typography>
                    </div>
                  </CardBody>
                </Card>
              </div>
            </div>
          )}
        </CardBody>
      </Card>
    </>
  );
}

export default Profile;
