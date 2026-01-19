import AuthenticatedLayout from "@/src/layout/authLayout";
import LoginsList from "@/src/tables/logins";

const LoginsListScreen = ({ route }: any) => {
  // Provide a default value for loanType if it's not passed
  const loanType = route?.params?.loanType ?? undefined;

  return (
    <AuthenticatedLayout>
      <LoginsList loanType={loanType} />
    </AuthenticatedLayout>
  );
}

export default LoginsListScreen;
