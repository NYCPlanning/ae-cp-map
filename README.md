# Capital Projects Map

Front end for Application Engineering's capital projects map.

# Running the project locally

### Dev setup:

### Ensure you're using the correct version of Node
The `.nvmrc` file tells you which version of node you should be using to run the project. If you're using [nvm](https://github.com/nvm-sh/nvm) and already have the correct version installed, you can switch by running  
 ```
 nvm use
```
from the root of this repo.

### Install dependencies
Once you have cloned this repo, install the necessary dependencies:
```
npm i
```

### Set up your `.env` file to point to a running instance of the [Zoning API](https://github.com/NYCPlanning/ae-zoning-api)
This project relies on data from a companion API known as the "Zoning API". You will need to set up a `.env` file pointing to a URL where an instance of the Zoning API is hosted. The easiest way to do this is to clone that repo and run it locally. To do that, follow these steps:

1. Go to the [GitHub repo](https://github.com/NYCPlanning/ae-zoning-api) for Zoning API
2. Follow the steps there to clone the project, run the API, and run its database using docker compose
3. Leave that Zoning API and its database running in a separate terminal, and navigate back to where you cloned this repo.
4. Back in your cloned copy of this repo, create a file called `.env` in the root folder of the project and copy the contents of `sample.env` into that new file. The default value in `sample.env` should set the Zoning API URL variable to the correct value for your locally running instance of Zoning API

### Run the project
Finally, to run this project locally:
```
npm run dev
```

## Pulling data from [Zoning API](https://github.com/NYCPlanning/ae-zoning-api)
This app relies heavily on data from the Zoning API backend application. It makes use of some front end libraries to make pulling data and managing the state of that data easier:

* [Axios](https://axios-http.com/docs/intro) - A framework-agnostic HTTP client for javascript and typescript applications
* [Kubb](https://www.kubb.dev/introduction) - A code generation library that reads [OpenAPI specification](https://www.openapis.org/) documents and generates typescript "client" libraries (sometimes also referred to as "SDKs"). It features a set of plugins to generate code for various JS/TS libraries, including Axios. By pointing Kubb at the [OpenAPI document for Zoning API](https://github.com/NYCPlanning/ae-zoning-api/blob/main/openapi/openapi.yaml), we can avoid writing a lot of boilerplate code.

### Regenerating the Zoning API client code
When the OpenAPI spec file for Zoning API changes, we will need to regenerate the client code in this repo. To do that, simply run `npm run kubb:generate`. Kubb is configured to put all generated code in `/app/gen`. Note that even though that code is generated, we do want to commit it and includes updates in PRs as necessary. A developer should **never** make manually changes or additions to code in the `/app/gen` folder. It should be purely what is outputted by Kubb.


Unless you think the contents of the Zoning API OpenAPI spec file have changed since the last time the client code was generated, you can safely skip this step.


## E2E Testing
This application is currently configured to use Playwright for end to end testing. 

Tests should be kept in the `./tests` folder and can be run with the `npm run test` command.

The `playwright.config` is used to configure tests and can be used to select which browsers we run our tests on, including mobile.

## Deploying to QA environment
This repo has a [Github Action workflow](.github/workflows/qa.yml) that allows DCP engineers to deploy feature branches to a QA environment hosted at https://qa-capitalplanning.nycplanningdigital.com/. This can be helpful for getting feedback from QA and Design staff on branches _before_ they are merged into `main`. Because this environment is shared by the team, it is recommended that you confirm with other engineers that they are not using it before deploying.

To deploy to this environment:
1. Click the "Actions" tab at the top of the page for this repo
2. Select the "Deploy to quality assurance" workflow from the list on the left side of the page
3. Click "Run workflow"
4. Select the branch you want to deploy and click "Run workflow"

Once the workflow runs successfully, your branch should be deployed at https://qa-capitalplanning.nycplanningdigital.com/.

## Deploying to Production
This repo has a [Github Action workflow](.github/workflows/production.yml) that allows DCP engineers to request deployments to production. Once a deployment is kicked off, members of the `application-engineering-production-approvers` Github team will receive a notification to approve or deny the deployment. 

To request a deployment to production:
1. Click the "Actions" tab at the top of the page for this repo
2. Select the "Deploy to production" workflow from the list on the left side of the page
3. Click "Run workflow"
4. Make sure the `main` branch is selected and click "Run workflow"

> Note that all productions deployments are subject to the ITD Change Management process in addition the approval described above.

## Feature flags

Feature flags let us merge unfinished work into `main` without showing it to users. Each flag is an environment variable set to `ON` or `OFF`, with a separate value for each environment.

### Turning a flag on or off

Change the flag's value in the environment's workflow file, then deploy:

| Environment | Where to set it | How to deploy |
|---|---|---|
| Local | `.env` | Restart the dev server |
| QA | [`qa.yml`](.github/workflows/qa.yml) | Push your branch, then run the QA workflow on it |
| Staging | [`staging.yml`](.github/workflows/staging.yml) | Merge to `main` (deploys automatically) |
| Production | [`production.yml`](.github/workflows/production.yml) | Merge to `main`, then run the production workflow (requires approval) |

In the workflow files, flag names start with `HD_`. This prefix is required by the [GitHub Action we use to deploy to Heroku](https://github.com/akhileshns/heroku-deploy/blob/v3.13.15/README.md?plain=1#L473-L477), not by Heroku itself. It tells the action which variables to send to Heroku, and the action removes it before saving them. Without the prefix, the variable never reaches Heroku.

```yaml
HD_VITE_PRINT_MAP_FEATURE: ON
```

In `.env`, leave off the `HD_`:

```
VITE_PRINT_MAP_FEATURE=ON
```

Use `ON` in all caps. Any other value, such as `true` or `on`, leaves the feature off.

### How values reach the app

Our deployed apps run on Heroku, which stores environment variables as "config vars". On each deploy:

1. The [deploy action](https://github.com/akhileshns/heroku-deploy/blob/v3.13.15/index.js#L37-L56) takes every variable in the workflow file that starts with `HD_`, removes the prefix, and saves it as a Heroku config var. This overwrites the existing value.
2. The action pushes the code to Heroku, which builds the app.
3. Vite writes the `VITE_` values into the built code.

This means:

- **Change flags in the workflow file, not in Heroku.** Changing a `VITE_` config var in Heroku doesn't rebuild the app, and the next deploy overwrites it.
- **Config vars show what was last set, not always what's live.** If someone edits one in Heroku, the site keeps the old value until the next build.
- **Deleting a flag from a workflow file doesn't delete it from Heroku.** Remove the old config var in Heroku separately.
- **Values stored in GitHub settings need a new commit to take effect.** This applies to values like `${{secrets.VITE_ZONING_API_URL}}`. Redeploying a commit that's already live updates the config var but normally doesn't rebuild the app.

### Adding a flag

1. Add `VITE_MY_FEATURE=OFF` to `sample.env` and set it in your own `.env`.
2. Add `HD_VITE_MY_FEATURE` to all three workflow files.
3. Add the flag to `vite-env.d.ts`, `app/schema/env.ts`, and `app/utils/env.ts`.
4. Check it in code with `env.myFeature === "ON"`.
5. To use it in tests, add it to the `FeatureFlag` type in `app/test-utils/feature-flags.ts`, then test both states with `withFeature("myFeature", "ON")` and `withFeature("myFeature", "OFF")`.

Flags are required, so the app will fail with an error if one is missing. After pulling a new flag, add it to your `.env`.

For an example, see the print map feature:
- [#670](https://github.com/NYCPlanning/ae-cp-map/pull/670) adds the flag (steps 1–3)
- [#671](https://github.com/NYCPlanning/ae-cp-map/pull/671) uses it to hide a page and tests both states (steps 4–5)

### Releasing a feature

1. Turn the flag on in QA to get feedback.
2. Turn it on in staging to check it alongside everything else in `main`.
3. Turn it on in production to release it.
4. Once it's stable, remove the flag and its checks from the code, the workflow files, and Heroku.
