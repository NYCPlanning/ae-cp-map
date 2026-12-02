import {
  findAgencies,
  findBoroughs,
  findCapitalProjects,
  findFacilities,
  findCommunityBoardBudgetRequests,
  FindFacilitiesQueryParamsFacilityJurisdictionsEnumKey,
  FindFacilitiesQueryParamsFacilityOperatorTypesEnumKey,
} from "~/gen";
import {
  data,
  LoaderFunctionArgs,
  useLoaderData,
  useLocation,
  useNavigate,
  useNavigation,
  useOutletContext,
  useSearchParams,
} from "react-router";
import {
  DarkableIconProps,
  EducationIcon,
  Flex,
  HealthIcon,
  HousingIcon,
  InfrastructureIcon,
  ParksIcon,
  PeopleIcon,
  SafetyIcon,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  TransportationIcon,
} from "@nycplanning/streetscape";
import { Pagination } from "../components/Pagination";
import { useState, useEffect } from "react";
import { ContentPanelAccordion } from "../components/ContentPanelAccordion";
import { CapitalProjectsResults } from "~/components/ResultsPanel/CapitalProjectsResults";
import { BudgetRequestsResults } from "~/components/ResultsPanel/BudgetRequestsResults";
import { FacilitiesResults } from "~/components/ResultsPanel/FacilitiesResults";
export const urlPaths = [
  "capital-projects",
  "community-board-budget-requests",
  "facilities",
];
import { ExportDataModal } from "../components/ExportDataModal";
import { env } from "~/utils/env";
import { ADDRESS_SEARCH_RADIUS } from "~/components/HeaderBar/AddressSearch";
import { SelectedLocations } from "~/components/SelectedLocations";
import { useStore } from "~/store";

export const policyAreaIcons: Record<
  number,
  (props: DarkableIconProps) => JSX.Element
> = {
  1: HealthIcon,
  2: EducationIcon,
  3: SafetyIcon,
  4: InfrastructureIcon,
  5: HousingIcon,
  6: TransportationIcon,
  7: ParksIcon,
  8: PeopleIcon,
};

const { zoningApiUrl } = env;

const tabs = [
  { urlPath: "capital-projects", label: "Capital Projects" },
  { urlPath: "community-board-budget-requests", label: "Budget Requests" },
  { urlPath: "facilities", label: "Facilities" },
];

export async function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);

  const boundaryType = url.searchParams.get("boundaryType");
  const boroughId = url.searchParams.get("boroughId");
  const boroughIdsString = url.searchParams.get("boroughIds");
  const boroughIds =
    boroughIdsString !== null ? boroughIdsString.split(",") : null;
  const boundaryId = url.searchParams.get("boundaryId");
  const cityCouncilDistrictIdsString = url.searchParams.get(
    "cityCouncilDistrictIds",
  );
  const cityCouncilDistrictIds =
    cityCouncilDistrictIdsString !== null
      ? cityCouncilDistrictIdsString.split(",")
      : boundaryId !== null
        ? [boundaryId]
        : null;
  const cbbrAgencyCategoryResponseIds = url.searchParams.get(
    "cbbrAgencyCategoryResponseIds",
  );
  const communityDistrictIdsString = url.searchParams.get(
    "communityDistrictIds",
  ) as string;
  const communityDistrictIds =
    communityDistrictIdsString !== null
      ? communityDistrictIdsString.split(",")
      : boroughId === null || boundaryId === null
        ? null
        : [`${boroughId}${boundaryId}`];

  const cbbrNeedGroupId = url.searchParams.get("cbbrNeedGroupId");
  const itemsPerPage = 7;
  const cbbrPageParam = url.searchParams.get("cbbrPage");
  const cbbrPolicyAreaId = url.searchParams.get("cbbrPolicyAreaId");
  const cbbrAgencyInitials = url.searchParams.get("cbbrAgencyInitials");
  const bufferParam = url.searchParams.get("radius");
  const buffer = bufferParam === null ? -1 : parseInt(bufferParam);
  const pin = url.searchParams.get("pin");
  const [lon, lat] =
    pin === null
      ? [undefined, undefined]
      : pin.split(",").map((d) => parseFloat(d));

  const cbbrPage = cbbrPageParam === null ? 1 : parseInt(cbbrPageParam);
  if (isNaN(cbbrPage)) {
    throw data("Bad Request", { status: 400 });
  }
  const cbbrOffset = (cbbrPage - 1) * itemsPerPage;
  const budgetRequestsPromise = findCommunityBoardBudgetRequests(
    {
      ...(communityDistrictIds !== null && boundaryType === "cd"
        ? { communityDistrictIds }
        : {}),
      ...(cityCouncilDistrictIds !== null && boundaryType === "ccd"
        ? { cityCouncilDistrictIds }
        : {}),
      ...(boroughIds !== null && boundaryType === "borough"
        ? { boroughIds: boroughIds }
        : {}),
      ...(buffer >= ADDRESS_SEARCH_RADIUS.MIN &&
      buffer <= ADDRESS_SEARCH_RADIUS.MAX &&
      lon !== undefined &&
      lat !== undefined
        ? { geometry: "Point", buffer, lats: [lat], lons: [lon] }
        : {}),
      cbbrType: "C",
      cbbrAgencyCategoryResponseIds:
        cbbrAgencyCategoryResponseIds === null
          ? undefined
          : cbbrAgencyCategoryResponseIds
              .split(",")
              .map((item) => parseInt(item)),
      cbbrNeedGroupId:
        cbbrNeedGroupId === null ? undefined : parseInt(cbbrNeedGroupId),
      cbbrPolicyAreaId:
        cbbrPolicyAreaId === null ? undefined : parseInt(cbbrPolicyAreaId),
      agencyInitials:
        cbbrAgencyInitials === null ? undefined : cbbrAgencyInitials,
      limit: itemsPerPage,
      offset: cbbrOffset,
    },
    {
      baseURL: `${zoningApiUrl}/api`,
    },
  );

  const cpPageParam = url.searchParams.get("cpPage");
  const cpPage = cpPageParam === null ? 1 : parseInt(cpPageParam);
  if (isNaN(cpPage)) {
    throw data("Bad Request", { status: 400 });
  }
  const cpOffset = (cpPage - 1) * itemsPerPage;
  const managingAgency = url.searchParams.get("managingAgency");
  const agencyBudget = url.searchParams.get("agencyBudget");
  const commitmentsTotalMin = url.searchParams.get("commitmentsTotalMin");
  const commitmentsTotalMax = url.searchParams.get("commitmentsTotalMax");
  const capitalProjectsPromise = findCapitalProjects(
    {
      ...(communityDistrictIds !== null && boundaryType === "cd"
        ? { communityDistrictIds }
        : {}),
      ...(cityCouncilDistrictIds !== null && boundaryType === "ccd"
        ? { cityCouncilDistrictIds }
        : {}),
      ...(boroughIds !== null && boundaryType === "borough"
        ? { boroughIds: boroughIds }
        : {}),
      ...(buffer >= ADDRESS_SEARCH_RADIUS.MIN &&
      buffer <= ADDRESS_SEARCH_RADIUS.MAX &&
      lon !== undefined &&
      lat !== undefined
        ? { geometry: "Point", buffer, lats: [lat], lons: [lon] }
        : {}),
      ...(managingAgency === null ? {} : { managingAgency }),
      ...(agencyBudget === null ? {} : { agencyBudget }),
      ...(commitmentsTotalMin === null ? {} : { commitmentsTotalMin }),
      ...(commitmentsTotalMax === null ? {} : { commitmentsTotalMax }),
      ...(boundaryId !== null ||
      boroughIds !== null ||
      cityCouncilDistrictIds !== null ||
      communityDistrictIds !== null ||
      (buffer >= ADDRESS_SEARCH_RADIUS.MIN &&
        buffer <= ADDRESS_SEARCH_RADIUS.MAX &&
        lon !== undefined &&
        lat !== undefined)
        ? {}
        : { isMapped: true }),
      limit: itemsPerPage,
      offset: cpOffset,
    },
    {
      baseURL: `${zoningApiUrl}/api`,
    },
  );

  const agenciesPromise = findAgencies({
    baseURL: `${zoningApiUrl}/api`,
  });

  const boroughsPromise = findBoroughs({
    baseURL: `${zoningApiUrl}/api`,
  });

  const facilitiesPageParam = url.searchParams.get("facilitiesPage");
  const facilitiesPage =
    facilitiesPageParam === null ? 1 : parseInt(facilitiesPageParam);
  if (isNaN(facilitiesPage)) {
    throw data("Bad Request", { status: 400 });
  }
  const facilityOffset = (facilitiesPage - 1) * itemsPerPage;
  const facilityJurisdictions = url.searchParams.get("facilityJurisdictions");
  const facilityTypes = url.searchParams.get("facilityTypes");
  const facilityOversightAgency = url.searchParams.get(
    "facilityOversightAgency",
  );
  const facilityCategoryIds = url.searchParams.get("facilityCategoryIds");
  const facilityGroupIds = url.searchParams.get("facilityGroupIds");
  const facilitySubgroupIds = url.searchParams.get("facilitySubgroupIds");
  const bbl = url.searchParams.get("bbl");
  const bin = url.searchParams.get("bin");
  const facilitiesPromise = findFacilities(
    {
      ...(communityDistrictIds !== null && boundaryType === "cd"
        ? { communityDistrictIds }
        : {}),
      ...(cityCouncilDistrictIds !== null && boundaryType === "ccd"
        ? { cityCouncilDistrictIds }
        : {}),
      ...(boroughIds !== null && boundaryType === "borough"
        ? { boroughIds: boroughIds }
        : {}),
      ...(buffer >= ADDRESS_SEARCH_RADIUS.MIN &&
      buffer <= ADDRESS_SEARCH_RADIUS.MAX &&
      lon !== undefined &&
      lat !== undefined
        ? { geometry: "Point", buffer, lats: [lat], lons: [lon] }
        : {}),
      facilityJurisdictions:
        facilityJurisdictions === null
          ? undefined
          : (facilityJurisdictions.split(
              ",",
            ) as FindFacilitiesQueryParamsFacilityJurisdictionsEnumKey[]),
      facilityOperatorTypes:
        facilityTypes === null
          ? undefined
          : (facilityTypes.split(
              ",",
            ) as FindFacilitiesQueryParamsFacilityOperatorTypesEnumKey[]),
      facilityOversightAgency:
        facilityOversightAgency === null ? undefined : facilityOversightAgency,
      facilityCategoryIds:
        facilityCategoryIds === null
          ? undefined
          : facilityCategoryIds.split(",").map((item) => parseInt(item)),
      facilityGroupIds:
        facilityGroupIds === null
          ? undefined
          : facilityGroupIds.split(",").map((item) => parseInt(item)),
      facilitySubgroupIds:
        facilitySubgroupIds === null
          ? undefined
          : facilitySubgroupIds.split(",").map((item) => parseInt(item)),
      bbl: bbl === null ? undefined : bbl,
      bin: bin === null ? undefined : bin,
      limit: itemsPerPage,
      offset: facilityOffset,
    },
    {
      baseURL: `${zoningApiUrl}/api`,
    },
  );

  const [
    budgetRequestsResponse,
    capitalProjectsResponse,
    agenciesResponse,
    boroughsResponse,
    facilitiesResponse,
  ] = await Promise.all([
    budgetRequestsPromise,
    capitalProjectsPromise,
    agenciesPromise,
    boroughsPromise,
    facilitiesPromise,
  ]);

  return {
    agenciesResponse,
    boroughsResponse,
    budgetRequestsResponse,
    capitalProjectsResponse,
    facilitiesResponse,
  };
}

export default function ResultsPanel() {
  const {
    cbbrAgencyCategoryResponseCheckboxes,
    facilityJurisdictionCheckboxes,
    facilityTypeCheckboxes,
    facilitySubgroupCheckboxes,
  } = useStore((state) => state);

  const zeroCBBRs = !cbbrAgencyCategoryResponseCheckboxes.some(
    (c) => c.checked === true,
  );

  const zeroFacilities =
    !facilityJurisdictionCheckboxes.some((c) => c.checked === true) ||
    !facilityTypeCheckboxes.some((c) => c.checked === true) ||
    !facilitySubgroupCheckboxes.some((c) => c.checked === true);

  const {
    budgetRequestsResponse,
    capitalProjectsResponse: { capitalProjects, totalProjects },
    facilitiesResponse,
    agenciesResponse: { agencies },
  } = useLoaderData<typeof loader>();
  const { communityBoardBudgetRequests, totalBudgetRequests } = zeroCBBRs
    ? { communityBoardBudgetRequests: [], totalBudgetRequests: 0 }
    : budgetRequestsResponse;

  const { facilities, totalFacilities } = zeroFacilities
    ? { facilities: [], totalFacilities: 0 }
    : facilitiesResponse;

  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [tabIndex, setTabIndex] = useState(() =>
    tabs.findIndex((tab) => `/${tab.urlPath}` === pathname),
  );
  const navigation = useNavigation();
  const isNavigating = Boolean(navigation.location);

  useEffect(() => {
    setTabIndex(tabs.findIndex((tab) => `/${tab.urlPath}` === pathname));
  }, [pathname]);

  const handleTabsChange = (index: number) => {
    navigate({
      pathname: tabs[index].urlPath,
      search: `?${searchParams.toString()}`,
    });
  };

  const boundaryType = searchParams.get("boundaryType");
  const boroughId = searchParams.get("boroughId");
  const boundaryId = searchParams.get("boundaryId");
  const cityCouncilDistrictIdsString = searchParams.get(
    "cityCouncilDistrictIds",
  );
  const cityCouncilDistrictIds =
    cityCouncilDistrictIdsString !== null
      ? cityCouncilDistrictIdsString.split(",")
      : boundaryId !== null
        ? [boundaryId]
        : null;
  const communityDistrictIdsString = searchParams.get(
    "communityDistrictIds",
  ) as string;
  const communityDistrictIds =
    communityDistrictIdsString !== null
      ? communityDistrictIdsString.split(",")
      : boroughId === null || boundaryId === null
        ? null
        : [`${boroughId}${boundaryId}`];

  const { hoveredOverItem, setHoveredOverItem, clearRadiusFilter } =
    useOutletContext<{
      hoveredOverItem: string;
      setHoveredOverItem: (v: string | null) => void;
      clearRadiusFilter: () => void;
    }>();

  const boroughIds = searchParams.get("boroughIds");
  const radiusParam = searchParams.get("radius");
  const radius = radiusParam === null ? -1 : parseInt(radiusParam);

  const showSelections =
    (boundaryType !== null && boundaryId !== null) ||
    (boundaryType !== null && boroughIds !== null && boroughIds.length > 0) ||
    (boundaryType !== null &&
      cityCouncilDistrictIds !== null &&
      cityCouncilDistrictIds.length > 0) ||
    (boundaryType !== null &&
      communityDistrictIds !== null &&
      communityDistrictIds.length > 0) ||
    (radius !== null && radius > 0);

  return (
    <ContentPanelAccordion accordionHeading={`Results`}>
      {showSelections && (
        <SelectedLocations clearRadiusFilter={clearRadiusFilter} />
      )}
      <Tabs index={tabIndex} onChange={handleTabsChange} isFitted={true}>
        <TabList
          maxWidth={"100%"}
          borderBottomWidth="1px"
          borderColor="gray.200"
          marginY={2}
        >
          <Tab fontSize={"xs"} flexWrap={"wrap"}>
            <Text>Capital&nbsp;Projects&nbsp;</Text>
          </Tab>
          <Tab fontSize={"xs"} flexWrap={"wrap"}>
            <Text>Budget&nbsp;Requests&nbsp;</Text>
          </Tab>
          <Tab fontSize={"xs"} flexWrap={"wrap"}>
            <Text>Facilities&nbsp;</Text>
          </Tab>
        </TabList>

        <TabPanels>
          <TabPanel padding={0}>
            <CapitalProjectsResults
              agencies={agencies}
              capitalProjects={capitalProjects}
              hoveredOverItem={hoveredOverItem}
              isNavigating={isNavigating}
              setHoveredOverItem={setHoveredOverItem}
            />
          </TabPanel>
          <TabPanel padding={0}>
            <BudgetRequestsResults
              budgetRequests={communityBoardBudgetRequests}
              hoveredOverItem={hoveredOverItem}
              isNavigating={isNavigating}
              policyAreaIcons={policyAreaIcons}
              setHoveredOverItem={setHoveredOverItem}
            />
          </TabPanel>
          <TabPanel padding={0}>
            <FacilitiesResults
              agencies={agencies}
              facilities={facilities}
              hoveredOverItem={hoveredOverItem}
              isNavigating={isNavigating}
              setHoveredOverItem={setHoveredOverItem}
            />
          </TabPanel>
        </TabPanels>
      </Tabs>
      <Flex
        paddingTop={4}
        alignItems="center"
        justifyContent="space-between"
        marginTop="auto"
        marginBottom={{ base: 4, md: 0 }}
        borderTopWidth="1px"
        borderColor="gray.300"
      >
        <Pagination
          total={
            tabIndex === 0
              ? totalProjects
              : tabIndex === 1
                ? totalBudgetRequests
                : totalFacilities
          }
          pageParamKey={
            tabIndex === 0
              ? "cpPage"
              : tabIndex === 1
                ? "cbbrPage"
                : "facilitiesPage"
          }
          label={tabs[tabIndex].label}
        />
        <ExportDataModal />
      </Flex>
    </ContentPanelAccordion>
  );
}
