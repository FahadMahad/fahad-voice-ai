
const SUPABASE_URL = "https://szcxsjuyrqbljzqxyes.supabase.co";
const SUPABASE_KEY = "sb\_publishable\_OfE7GuLuuS\_TCZB6j\_Z9IA\_M-5hkuib

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const form = document.getElementById("registerForm");
const notice = document.getElementById("notice");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const username = form.elements["username"].value.trim();
  const email = form.elements["email"].value.trim();
  const password = form.elements["password"].value;

  notice.textContent = "Creating your account...";

  try {
    const { error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        data: { username }
      }
    });

    if (error) throw error;

    notice.textContent =
      "Account created! Check your email to confirm. Your access request is pending approval.";

    form.reset();

  } catch (error) {
    notice.textContent = error.message;
  }
});
