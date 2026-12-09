import { SQSHandler } from "aws-lambda";


export const handler: SQSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));
    for (const record of event.Records) {
    const failure = JSON.parse(record.body);
    const snsRecord = failure.requestPayload?.Records?.[0]?.Sns;

    console.log(
      "Failed event",
      JSON.stringify({
        error: failure.responsePayload?.errorMessage,
        event: snsRecord ? JSON.parse(snsRecord.Message) : null,
        attributes: snsRecord?.MessageAttributes,
      })
    );
  }
};
