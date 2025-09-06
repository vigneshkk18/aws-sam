import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';

/**
 *
 * Event doc: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html#api-gateway-simple-proxy-for-lambda-input-format
 * @param {Object} event - API Gateway Lambda Proxy Input Format
 *
 * Return doc: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html
 * @returns {Object} object - API Gateway Lambda Proxy Output Format
 *
 */

export const lambdaHandler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  const headers: APIGatewayProxyResult['headers'] = {
    'Access-Control-Allow-Headers': '*',
    'Access-Control-Allow-Origin': '*', // Allow from anywhere
    'Content-Type': 'application/json',
  };
  try {
    let name: string | null = JSON.parse(event.body || '{}')?.name;

    if (!name) {
      return { statusCode: 400, headers, body: JSON.stringify({ message: 'Name required' }) };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        message: `Hello ${name}`,
      }),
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
