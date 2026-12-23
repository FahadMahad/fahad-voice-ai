
const SUPABASE_URL = "https://szcxsjuyrqbljzqxyes.supabase.co";
const SUPABASE_KEY = "sb_publishable_OfE7GuLuuS_TCZB6j_Z9IA_M-5hkuib";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const form = document.getElementById("registerForm");
const notice = document.getElementById("notice");

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = form.elements["username"].value.trim();
    const email = form.elements["email"].value.trim();
    const password = form.elements["password"].value;

    notice.textContent = "Creating your account...";

    try {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: { username }
        }
      });

      if (error) throw error;

      if (!data.user) {
        throw new Error("Account could not be created.");
      }

      if (data.session) {
        const { error: requestError } = await supabaseClient
          .from("voice_requests")
          .insert({
            user_id: data.user.id,
            username,
            email,
            status: "pending"
          });

        if (requestError) throw requestError;
      }

      notice.textContent =
        "Registration successful! Check your email to confirm your account.";

      form.reset();

    } catch (error) {
      notice.textContent = error.message;
    }
  });
}
