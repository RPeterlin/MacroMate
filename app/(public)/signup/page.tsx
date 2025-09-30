import Link from "next/link";
import Button from "../../../components/Button";
import LabelInput from "../../../components/LabelInput";
import { loginAction } from "../../../lib/actions/loginActions";

export default function SignupPage() {
  return (
    <section className="flex flex-col justify-center items-center min-h-screen bg-linear-to-tr from-[#2D1400] to-[#040303]">
      {/* The form */}
      <form className="w-70">
        <LabelInput label="Email" name="email" type="email" />
        <LabelInput label="Password" name="password" type="password" />
        <LabelInput
          label="Confirm password"
          name="passwordConf"
          type="password"
        />
        <div className="w-full h-12">
          <Button
            clickHandler={loginAction}
            className="font-bold w-full h-full"
          >
            Login
          </Button>
        </div>
      </form>

      {/* Other login options */}
      <div className="relative w-70 mt-8 text-center">
        <div className="absolute left-0 right-55 top-1/2 h-px bg-[#76767650] z-10"></div>
        <div className="absolute left-55 right-0 top-1/2 h-px bg-[#76767650] z-10"></div>
        <div className="text-sm text-[#767676]">Or continue with</div>
      </div>

      <div className="w-70 flex justify-center relative">
        <img
          src="/svgs/google.svg"
          alt="Google logo"
          className="w-5 h-5 my-6 mr-2"
        />
        <img
          src="/svgs/facebook.svg"
          alt="Facebook logo"
          className="w-5 h-5 my-6"
        />
        <div className="absolute left-0 right-0 bottom-0 h-px bg-[#76767650] z-10"></div>
      </div>

      {/* Link to signup */}
      <div className="mt-6 text-[#767676] text-center">
        Already have an account?{" "}
        <Link href="/login" className="text-primary">
          Login
        </Link>
      </div>
    </section>
  );
}
