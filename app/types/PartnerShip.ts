export interface PartnerShipProps {
    Title: string,
    Link: string,
    Logo: {
        data: {
            id: number;
            attributes: {
                url: string;
                alternativeText: string;
            };
        }[]
    }
}
export interface LandScapeProps {
  Buttonlink: string;
  rotate:boolean;
  Image: {
    data: {
      attributes: {
        url: string;
        alternativeText: string;
      };
    };
  };
  List: {
    Name: string;
  }[];
}