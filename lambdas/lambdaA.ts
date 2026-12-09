/* eslint-disable import/extensions, import/no-absolute-path */
import { SNSHandler } from "aws-lambda";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { DBEventItem, Event  } from "../shared/types";
import { createDDbDocClient } from "../shared/db";

const ddbDocClient = createDDbDocClient();

export const handler: SNSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));
  const message = JSON.parse(event.Records[0].Sns.Message);
  const attributeName =
    event.Records[0].Sns.MessageAttributes.venue_type.Value.toString();
    event.Records[1].Sns.MessageAttributes.event_type.Value.toString();

  await ddbDocClient.send(
    new UpdateCommand({
      TableName: process.env.TABLE_NAME,
      Key: {
        id: message.id,
        title: message.title,
        capacity: message.capacity,
        ticketPrice: message.ticketPrice
      },
      UpdateExpression: "SET #attr = :value",
      ExpressionAttributeNames: {
        "#attr": attributeName,
      },
      ExpressionAttributeValues: {
        ":value": message.value,
      },
    })
  );
};
