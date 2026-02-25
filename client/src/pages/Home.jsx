import Layout from "../layout/Layout";
import PlaceRow from "../components/PlaceRow";
import places from "../data/places";

export default function Home() {
  return (
    <Layout>
      <PlaceRow title="Popular homes in North Goa" data={places} />
      <PlaceRow title="Available in South Goa this weekend" data={places} />
      <PlaceRow title="Stay in Mumbai" data={places} />
      <PlaceRow title="Available in Satara this weekend" data={places} />
      <PlaceRow title="Homes in Bengaluru" data={places} />
    </Layout>
  );
}