// Creates the "bio" content type used by pages/index.tsx.
// Run: npx contentful-cli space migration --space-id <SPACE_ID> --management-token <CMA_TOKEN> contentful/migrations/01-create-bio.js
module.exports = function (migration) {
  const bio = migration
    .createContentType("bio")
    .name("Bio")
    .description("Homepage intro: name, current role and bio text. Keep a single entry.")
    .displayField("name");

  bio.createField("name").name("Name").type("Symbol").required(true);
  bio.createField("currentRole").name("Current role").type("Symbol").required(true);
  bio.createField("bio").name("Bio").type("Text").required(true);

  bio.changeFieldControl("bio", "builtin", "markdown");
};
