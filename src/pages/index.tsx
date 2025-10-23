import {Layout, EngineerDashBoard, PageLayout, NoDataFound, Onboarding} from "@/components";
import {useProfileDetail} from "@/hooks";

export default function Home() {
  const {profileDetails, isLoading, error} = useProfileDetail();

  if (error) {
    return <NoDataFound pageName="Dashboard"></NoDataFound>;
  }
  return (
    <Layout>
      {profileDetails && (
        <PageLayout pageName="Dashboard">
          <EngineerDashBoard />
        </PageLayout>
      )}

      {!profileDetails && (
        <PageLayout pageName={`Let's get onboarded `}>
          <Onboarding />
        </PageLayout>
      )}
    </Layout>
  );
}
