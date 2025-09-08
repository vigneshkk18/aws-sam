import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { Faker, en } from '@faker-js/faker';

/**
 *
 * Event doc: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html#api-gateway-simple-proxy-for-lambda-input-format
 * @param {Object} event - API Gateway Lambda Proxy Input Format
 *
 * Return doc: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html
 * @returns {Object} object - API Gateway Lambda Proxy Output Format
 *
 */

declare global {
  var faker: Faker;
}

globalThis.faker = new Faker({ locale: [en] });

export const lambdaHandler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  const headers: APIGatewayProxyResult['headers'] = {
    'Access-Control-Allow-Headers': '*',
    'Access-Control-Allow-Origin': '*', // Allow from anywhere
    'Content-Type': 'application/json',
  };
  try {
    const count = +(event.queryStringParameters?.count || 10);

    const data = Array.from({ length: count }, () => ({
      id: faker.string.uuid(),
      name: faker.person.fullName(),
      email: faker.internet.email(),
      avatar: faker.image.avatarGitHub(),
    }));

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ data }),
    };
  } catch (err) {
    console.log(err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        message: 'some error happened',
      }),
    };
  }
};
