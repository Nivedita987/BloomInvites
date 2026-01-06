// // from lovable
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// const API_URL = "http://localhost:5000/api/auth";

// const Auth = () => {
//   const [isLogin, setIsLogin] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const res = await fetch(
//         `${API_URL}/${isLogin ? "login" : "signup"}`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(formData),
//         }
//       );

//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error);

//       localStorage.setItem("token", data.token);
//       localStorage.setItem(
//         "user",
//         JSON.stringify({
//           name: data.user.name,
//           email: data.user.email,
//           initials: data.user.name.substring(0, 2).toUpperCase(),
//         })
//       );

//       navigate("/");
//     } catch (err) {
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center">
//       <form
//         onSubmit={handleSubmit}
//         className="w-full max-w-md space-y-4 border p-6 rounded"
//       >
//         <h1 className="text-2xl font-bold text-center">
//           {isLogin ? "Sign In" : "Sign Up"}
//         </h1>

//         {!isLogin && (
//           <>
//             <Label>Name</Label>
//             <Input
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               required
//             />
//           </>
//         )}

//         <Label>Email</Label>
//         <Input
//           name="email"
//           type="email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />

//         <Label>Password</Label>
//         <Input
//           name="password"
//           type="password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//         />

//         <Button type="submit" className="w-full" disabled={loading}>
//           {loading ? "Please wait..." : isLogin ? "Login" : "Create Account"}
//         </Button>

//         <p
//           className="text-center text-sm cursor-pointer text-primary"
//           onClick={() => setIsLogin(!isLogin)}
//         >
//           {isLogin
//             ? "Don't have an account? Sign Up"
//             : "Already have an account? Sign In"}
//         </p>
//       </form>
//     </div>
//   );
// };

// export default Auth;


import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Leaf, Eye, EyeOff, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const API_URL = "http://localhost:5000/api/auth";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { toast } = useToast();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch(
        `${API_URL}/${isLogin ? "login" : "signup"}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");

      // ✅ Store token
      localStorage.setItem("token", data.token);

      // ✅ Store user (SINGLE letter initial)
      localStorage.setItem(
        "user",
        JSON.stringify({
          _id: data.user._id,
          name: data.user.name,
          email: data.user.email,
          initial: data.user.name.trim()[0].toUpperCase(),
        })
      );

      toast({
        title: isLogin ? "Welcome back!" : "Account created!",
        description: isLogin
          ? "You have successfully logged in."
          : "Your account has been created successfully.",
      });

      navigate("/");
    } catch (err) {
      toast({
        title: "Authentication failed",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* LEFT SIDE — UNCHANGED */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />

        <div className="absolute inset-0 flex items-center justify-center p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-6">
              <Leaf className="h-12 w-12 text-primary" />
              <span className="font-display text-4xl">
                <span className="text-primary">Bloom</span>
                <span className="text-accent">Invites</span>
              </span>
            </div>

            <h2 className="font-display text-3xl mb-4">
              Plant the Seeds of Love
            </h2>

            <p className="text-muted-foreground text-lg max-w-md">
              Create beautiful, eco-friendly wedding invitations that grow into
              flowers.
            </p>
          </motion.div>
        </div>
      </div>

      {/* RIGHT SIDE — UNCHANGED UI */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl mb-2">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-muted-foreground">
              {isLogin
                ? "Sign in to continue"
                : "Join us and start creating beautiful invitations"}
            </p>
          </div>

          <div className="flex bg-muted rounded-lg p-1 mb-8">
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2.5 rounded-md text-sm font-medium ${
                !isLogin ? "bg-background shadow-sm" : "text-muted-foreground"
              }`}
            >
              Sign Up
            </button>
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2.5 rounded-md text-sm font-medium ${
                isLogin ? "bg-background shadow-sm" : "text-muted-foreground"
              }`}
            >
              Sign In
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <AnimatePresence>
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2"
                >
                  <Label>Full Name</Label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required={!isLogin}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Password</Label>
              <div className="relative">
                <Input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Please wait..." : isLogin ? "Sign In" : "Create Account"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>

          <p className="text-center mt-8 text-sm">
            <Link to="/" className="text-primary">
              ← Back to Home
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Auth;
