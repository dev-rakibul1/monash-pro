export enum ORDER_STATUS {
  Cancelled = 0,
  Pending = 1,
  Confirmed = 2,
  Processing = 3,
  Shipped = 4,
  OutForDelivery = 5,
  Delivered = 6,
  Returned = 7,
  Refunded = 8,
}

/** 
| Status Code | Status Name      | Description                            |
| ----------- | ---------------- | -------------------------------------- |
| 0           | cancelled        | Order cancelled by user or admin       |
| 1           | pending          | Order placed, waiting for confirmation |
| 2           | confirmed        | Order confirmed by admin/vendor        |
| 3           | processing       | Products are being packed or prepared  |
| 4           | shipped          | Order handed over to delivery service  |
| 5           | out_for_delivery | Delivery person is on the way          |
| 6           | delivered        | Order successfully delivered           |
| 7           | returned         | Customer returned the order            |
| 8           | refunded         | Refund processed after return/cancel   |
*/
