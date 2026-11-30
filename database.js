(function () {
  "use strict";

  const config = window.DAMG_SUPABASE_CONFIG || {};
  const configured = Boolean(config.url && config.anonKey);
  const client = configured && window.supabase
    ? window.supabase.createClient(config.url, config.anonKey)
    : null;

  function requireClient() {
    if (!configured) {
      throw new Error("Supabase is not configured. Add your project URL and anon key in supabase-config.js.");
    }
    if (!client) {
      throw new Error("The Supabase client failed to load. Check your internet connection and reload.");
    }
    return client;
  }

  async function requireUser() {
    const activeClient = requireClient();
    const { data, error } = await activeClient.auth.getUser();
    if (error) throw new Error(`Could not verify your account: ${error.message}`);
    if (!data.user) throw new Error("Sign in to save or load your store data.");
    return data.user;
  }

  async function listRecords(recordType) {
    await requireUser();
    const { data, error } = await client
      .from("app_records")
      .select("id, record_type, payload, created_at, updated_at")
      .eq("record_type", recordType)
      .order("created_at", { ascending: false });

    if (error) throw new Error(`Could not load ${recordType} records: ${error.message}`);
    return data.map((record) => ({
      id: record.id,
      type: record.record_type,
      payload: record.payload,
      createdAt: record.created_at,
      updatedAt: record.updated_at
    }));
  }

  async function createRecord(recordType, payload) {
    await requireUser();
    const { data, error } = await client
      .from("app_records")
      .insert({ record_type: recordType, payload })
      .select("id, record_type, payload, created_at, updated_at")
      .single();

    if (error) throw new Error(`Could not save ${recordType}: ${error.message}`);
    return {
      id: data.id,
      type: data.record_type,
      payload: data.payload,
      createdAt: data.created_at,
      updatedAt: data.updated_at
    };
  }

  async function updateRecord(id, payload) {
    await requireUser();
    const { data, error } = await client
      .from("app_records")
      .update({ payload })
      .eq("id", id)
      .select("id, record_type, payload, created_at, updated_at")
      .single();

    if (error) throw new Error(`Could not update record: ${error.message}`);
    return {
      id: data.id,
      type: data.record_type,
      payload: data.payload,
      createdAt: data.created_at,
      updatedAt: data.updated_at
    };
  }

  window.DamgDatabase = {
    isConfigured: () => configured && Boolean(client),
    initialize: async () => {
      if (!configured) return { configured: false, user: null };
      requireClient();
      const { data, error } = await client.auth.getSession();
      if (error) throw new Error(`Could not restore your sign-in: ${error.message}`);
      return { configured: true, user: data.session?.user || null };
    },
    subscribe: (callback) => {
      if (!client) return () => {};
      const { data } = client.auth.onAuthStateChange((_event, session) => {
        callback(session?.user || null);
      });
      return () => data.subscription.unsubscribe();
    },
    signIn: async (email, password) => {
      const activeClient = requireClient();
      const { data, error } = await activeClient.auth.signInWithPassword({ email, password });
      if (error) throw new Error(`Sign-in failed: ${error.message}`);
      return data.user;
    },
    signUp: async (email, password) => {
      const activeClient = requireClient();
      const emailRedirectTo = `${window.location.origin}${window.location.pathname}`;
      const { data, error } = await activeClient.auth.signUp({
        email,
        password,
        options: { emailRedirectTo }
      });
      if (error) throw new Error(`Account creation failed: ${error.message}`);
      return data;
    },
    signOut: async () => {
      const activeClient = requireClient();
      const { error } = await activeClient.auth.signOut();
      if (error) throw new Error(`Sign-out failed: ${error.message}`);
    },
    listRecords,
    createRecord,
    updateRecord
  };
})();
